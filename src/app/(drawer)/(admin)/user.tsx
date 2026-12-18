import ModalUser from "@/components/admin/modal/ui/modal.user";
import TableContent from "@/components/admin/table/table.content";
import { ITableRow } from "@/components/admin/table/table.data";
import { IFilterField } from "@/components/admin/table/table.filter";
import { message } from "@/components/share/message-provider";
import { roleColors } from "@/constants/tokens";
import { FORMATE_DATE } from "@/constants/utils";
import { useDeleteUserMutation, useFetchUsersQuery } from "@/redux/api/userApi";
import { IUser } from "@/types/backend";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const PAGE_SIZE = 10;

const fields = {
  tableHead: [
    "No",
    "Email",
    "Role",
    "Gender",
    "Created At",
    "Updated At",
    "Action",
  ],
  widthArr: [50, 200, 100, 100, 150, 150, 120],
};

const ManageUserScreen = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [qs, setQs] = useState(
    `pageNumber=${currentPage}&pageSize=${PAGE_SIZE}`
  );
  const [isShowModal, setIsShowModal] = useState(false);
  const [dataInit, setDataInit] = useState<IUser | null>(null);
  const [sortField, setSortField] = useState<"createdAt" | "updatedAt" | null>(
    null
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [createdAtRange, setCreatedAtRange] = useState("");
  const [updatedAtRange, setUpdatedAtRange] = useState("");

  const [deleteUser] = useDeleteUserMutation();

  const { data, isLoading, isFetching, refetch } = useFetchUsersQuery(qs);
  const users = data?.result?.data ?? [];
  const meta = data?.result?.meta;

  useEffect(() => {
    let query = `pageNumber=${currentPage}&pageSize=${PAGE_SIZE}`;
    if (email) {
      query += `&email=${encodeURIComponent(email)}`;
    }
    if (role) {
      query += `&role=${encodeURIComponent(role)}`;
    }
    if (gender) {
      query += `&gender=${encodeURIComponent(gender)}`;
    }
    if (firstName) {
      query += `&firstName=${encodeURIComponent(firstName)}`;
    }
    if (lastName) {
      query += `&lastName=${encodeURIComponent(lastName)}`;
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
    sortOrder,
    role,
    email,
    gender,
    firstName,
    lastName,
    createdAtRange,
    updatedAtRange,
  ]);

  const rows: ITableRow[] = users.map((item, index) => {
    return {
      id: item.id,
      cells: [
        index + 1 + (currentPage - 1) * PAGE_SIZE,
        item.email,
        item.role,
        item.gender,
        dayjs(item.createdAt).format(FORMATE_DATE),
        dayjs(item.updatedAt).format(FORMATE_DATE),
        "actions",
      ],
    };
  });

  const handlePressAction = (id: string, type: "EDIT" | "DELETE") => {
    const user = users.find((item) => item.id === id);
    if (user) {
      setDataInit(user);
      type === "EDIT" && setIsShowModal(true);
    }
  };

  const handleDelete = async () => {
    if (dataInit?.id) {
      const res = await deleteUser(dataInit.id).unwrap();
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
      name: "Email",
      type: "text" as const,
      value: email,
      placeholder: "Enter email",
      onChange: setEmail,
    },
    {
      name: "FirstName",
      type: "text" as const,
      value: firstName,
      placeholder: "Enter first name",
      onChange: setFirstName,
    },
    {
      name: "LastName",
      type: "text" as const,
      value: lastName,
      placeholder: "Enter last name",
      onChange: setLastName,
    },
    {
      name: "Role",
      type: "select" as const,
      value: role,
      placeholder: "Select role",
      onChange: setRole,
      options: [
        { label: "All", value: "" },
        { label: "User", value: "User" },
        { label: "Admin", value: "Admin" },
      ],
    },
    {
      name: "Gender",
      type: "select" as const,
      value: gender,
      placeholder: "Select gender",
      onChange: setGender,
      options: [
        { label: "All", value: "" },
        { label: "Male", value: "Male" },
        { label: "Female", value: "Female" },
        { label: "Other", value: "Other" },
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
        name="USER"
        handleDelete={handleDelete}
        handlePressAction={handlePressAction}
        rows={rows}
        isFetching={isLoading || isFetching}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        sortField={sortField}
        setSortField={setSortField}
        fields={fields}
        meta={meta!}
        refetch={refetch}
        filter={filterFields}
        isHideCreate
        customRender={(cell, colIndex) => {
          if (colIndex === 2) {
            const roleName = (cell as string)?.toLowerCase();
            const roleColor = roleColors[roleName];
            return (
              <View
                key={colIndex}
                style={[
                  styles.roleBadge,
                  { borderColor: roleColor, borderWidth: 1 },
                ]}
              >
                <Text style={[styles.roleText, { color: roleColor }]}>
                  {cell}
                </Text>
              </View>
            );
          }
        }}
      />
      <ModalUser
        setDataInit={setDataInit}
        dataInit={dataInit}
        isOpen={isShowModal}
        setIsOpen={setIsShowModal}
      />
    </>
  );
};

const styles = StyleSheet.create({
  roleBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: "center",
  },
  roleText: {
    fontWeight: "600",
    textAlign: "center",
    fontSize: 12,
    textTransform: "capitalize",
  },
});

export default ManageUserScreen;
