import ModalQuiz from "@/components/admin/modal/ui/modal.quiz";
import TableContent from "@/components/admin/table/table.content";
import { ITableRow } from "@/components/admin/table/table.data";
import { IFilterField } from "@/components/admin/table/table.filter";
import { message } from "@/components/share/message-provider";
import { FORMATE_DATE } from "@/constants/utils";
import {
  useDeleteQuizMutation,
  useFetchQuizzesQuery,
} from "@/redux/api/quizApi";
import { IQuiz } from "@/types/backend";
import { skipToken } from "@reduxjs/toolkit/query";
import dayjs from "dayjs";
import { Href, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const PAGE_SIZE = 10;

const fields = {
  tableHead: [
    "No",
    "Title",
    "Type",
    "Difficulty",
    "Created At",
    "Updated At",
    "Action",
  ],
  widthArr: [50, 200, 100, 100, 150, 150, 120],
};

const ManageQuizScreen = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [qs, setQs] = useState(
    `pageNumber=${currentPage}&pageSize=${PAGE_SIZE}`
  );
  const [isShowModal, setIsShowModal] = useState(false);
  const [dataInit, setDataInit] = useState<IQuiz | null>(null);
  const [sortField, setSortField] = useState<"createdAt" | "updatedAt" | null>(
    null
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [createdAtRange, setCreatedAtRange] = useState("");
  const [updatedAtRange, setUpdatedAtRange] = useState("");
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const [deleteQuiz] = useDeleteQuizMutation();

  const { data, isFetching, isLoading, refetch } = useFetchQuizzesQuery(
    qs || skipToken
  );
  const quizzes = data?.result?.data ?? [];
  const meta = data?.result?.meta;

  const router = useRouter();

  useEffect(() => {
    let query = `pageNumber=${currentPage}&pageSize=${PAGE_SIZE}`;
    if (title) {
      query += `&title=${encodeURIComponent(title)}`;
    }
    if (type) {
      query += `&type=${encodeURIComponent(type)}`;
    }
    if (difficulty) {
      query += `&difficulty=${encodeURIComponent(difficulty)}`;
    }
    if (createdAtRange) {
      query += `&createdAtRange=${encodeURIComponent(createdAtRange)}`;
    }
    if (updatedAtRange) {
      query += `&updatedAtRange=${encodeURIComponent(updatedAtRange)}`;
    }
    if (sortField === "createdAt") {
      query += `&sortByCreatedAt=${sortOrder === "asc"}`;
    }
    if (sortField === "updatedAt") {
      query += `&sortByUpdatedAt=${sortOrder === "asc"}`;
    }
    setQs(query);
  }, [
    currentPage,
    sortField,
    title,
    type,
    difficulty,
    sortOrder,
    createdAtRange,
    updatedAtRange,
  ]);

  const rows: ITableRow[] = quizzes.map((item, index) => {
    return {
      id: item.id,
      cells: [
        index + 1 + (currentPage - 1) * PAGE_SIZE,
        item.title,
        item.type,
        item.difficulty,
        dayjs(item.createdAt).format(FORMATE_DATE),
        dayjs(item.updatedAt).format(FORMATE_DATE),
        "actions",
      ],
    };
  });

  const handlePressAction = (id: string, type: "EDIT" | "DELETE") => {
    const quiz = quizzes.find((item) => item.id === id);
    if (quiz) {
      setDataInit(quiz);
      type === "EDIT" && setIsShowModal(true);
    }
  };

  const handleDelete = async () => {
    if (dataInit?.id) {
      const res = await deleteQuiz(dataInit.id).unwrap();
      if (res?.statusCode !== 400) {
        message.success(res.message);
        setDataInit(null);
      } else {
        message.error(res.message);
      }
    }
  };

  const filterFields: IFilterField[] = [
    {
      name: "Title",
      type: "text" as const,
      value: title,
      placeholder: "Enter title",
      onChange: setTitle,
    },
    {
      name: "Type",
      type: "select" as const,
      value: type,
      placeholder: "Select type",
      onChange: setType,
      options: [
        { label: "All", value: "" },
        { label: "Reading", value: "Reading" },
        { label: "Writing", value: "Writing" },
        { label: "Listening", value: "Listening" },
        { label: "Grammar", value: "Grammar" },
        { label: "Mixed", value: "Mixed" },
      ],
    },
    {
      name: "Difficulty",
      type: "select" as const,
      value: difficulty,
      placeholder: "Select difficulty",
      onChange: setDifficulty,
      options: [
        { label: "All", value: "" },
        { label: "Easy", value: "Easy" },
        { label: "Medium", value: "Medium" },
        { label: "Hard", value: "Hard" },
      ],
    },
    {
      name: "Created At",
      type: "date-range",
      value: createdAtRange,
      placeholder: "Select created date range",
      onChange: setCreatedAtRange,
    },
    {
      name: "Updated At",
      type: "date-range",
      value: updatedAtRange,
      placeholder: "Select updated date range",
      onChange: setUpdatedAtRange,
    },
  ];

  return (
    <>
      <TableContent
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        widthArr={fields.widthArr}
        name="QUIZ"
        setOpenModal={setIsShowModal}
        handleDelete={handleDelete}
        handlePressAction={handlePressAction}
        rows={rows}
        isFetching={isLoading || isFetching}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        sortField={sortField}
        setSortField={setSortField}
        fields={fields}
        filter={filterFields}
        meta={meta!}
        refetch={refetch}
        customRender={(cell, colIndex, rowData) => {
          if (colIndex === 0) {
            return (
              <TouchableOpacity
                key={colIndex}
                onPress={() => router.push(`/quiz/${rowData.id}` as Href)}
              >
                <Text style={styles.linkText}>{cell}</Text>
              </TouchableOpacity>
            );
          }
          if (colIndex === 2) {
            const quizType = cell as IQuiz["type"];

            return (
              <View
                key={colIndex}
                style={[
                  styles.typeBadge,
                  quizType === "Reading" && styles.readingBadge,
                  quizType === "Writing" && styles.writingBadge,
                  quizType === "Listening" && styles.listeningBadge,
                  quizType === "Grammar" && styles.grammarBadge,
                  quizType === "Mixed" && styles.mixedBadge,
                ]}
              >
                <Text
                  style={[
                    styles.typeText,
                    quizType === "Reading" && styles.readingText,
                    quizType === "Writing" && styles.writingText,
                    quizType === "Listening" && styles.listeningText,
                    quizType === "Grammar" && styles.grammarText,
                    quizType === "Mixed" && styles.mixedText,
                  ]}
                >
                  {quizType}
                </Text>
              </View>
            );
          }
          if (colIndex === 3) {
            const difficulty = cell as IQuiz["difficulty"];
            return (
              <View
                key={colIndex}
                style={[
                  styles.difficultyBadge,
                  difficulty === "Easy" && styles.easyBadge,
                  difficulty === "Medium" && styles.mediumBadge,
                  difficulty === "Hard" && styles.hardBadge,
                ]}
              >
                <Text
                  style={[
                    styles.difficultyText,
                    difficulty === "Easy" && styles.easyText,
                    difficulty === "Medium" && styles.mediumText,
                    difficulty === "Hard" && styles.hardText,
                  ]}
                >
                  {difficulty}
                </Text>
              </View>
            );
          }
        }}
      />
      <ModalQuiz
        setDataInit={setDataInit}
        dataInit={dataInit}
        isOpen={isShowModal}
        setIsOpen={setIsShowModal}
      />
    </>
  );
};

const styles = StyleSheet.create({
  linkText: {
    color: "#FC3C44",
    fontWeight: "600",
    textAlign: "center",
    textDecorationLine: "underline",
  },
  typeBadge: {
    alignSelf: "center",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  typeText: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  readingBadge: {
    borderColor: "#1890ff",
    backgroundColor: "#102a43",
  },
  readingText: {
    color: "#1890ff",
  },
  grammarBadge: {
    borderColor: "#52c41a",
    backgroundColor: "#162b13",
  },
  grammarText: {
    color: "#73d13d",
  },
  writingBadge: {
    borderColor: "#9254de",
    backgroundColor: "#21152f",
  },
  writingText: {
    color: "#b37feb",
  },
  listeningBadge: {
    borderColor: "#fa8c16",
    backgroundColor: "#2b1a0b",
  },
  listeningText: {
    color: "#ffa940",
  },
  mixedBadge: {
    borderColor: "#13c2c2",
    backgroundColor: "#102b2b",
  },
  mixedText: {
    color: "#36cfc9",
  },
  difficultyBadge: {
    alignSelf: "center",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  easyBadge: {
    borderColor: "#52c41a",
    backgroundColor: "#162b13",
  },
  easyText: {
    color: "#52c41a",
  },
  mediumBadge: {
    borderColor: "#faad14",
    backgroundColor: "#2b2110",
  },
  mediumText: {
    color: "#faad14",
  },
  hardBadge: {
    borderColor: "#ff4d4f",
    backgroundColor: "#2b1416",
  },
  hardText: {
    color: "#ff4d4f",
  },
});

export default ManageQuizScreen;
