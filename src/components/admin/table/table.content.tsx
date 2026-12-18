import LoadingSpinner from "@/components/share/spinner";
import { colors, fontSize } from "@/constants/tokens";
import { IMeta } from "@/types/backend";
import { FontAwesome6 } from "@expo/vector-icons";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CreateButton from "../other/create-button";
import Pagination from "../other/paginate";
import TableData, { ITableRow, TableCell } from "./table.data";
import TableFilter, { IFilterField } from "./table.filter";
import TableHeader from "./table.header";

interface IProps {
  currentPage: number;
  setCurrentPage: (v: number) => void;
  widthArr: number[];
  name: "QUIZ" | "USER";
  handleDelete: () => Promise<void>;
  handlePressAction: (id: string, type: "EDIT" | "DELETE") => void;
  rows: ITableRow[];
  customRender?: (
    cell: TableCell,
    colIndex: number,
    rowData: ITableRow
  ) => React.ReactNode;
  setOpenModal?: (v: boolean) => void;
  isFetching: boolean;
  sortOrder: "asc" | "desc";
  setSortOrder: (v: "asc" | "desc") => void;
  sortField: "createdAt" | "updatedAt" | null;
  setSortField: (v: "createdAt" | "updatedAt" | null) => void;
  fields: {
    tableHead: string[];
    widthArr: number[];
  };
  meta: IMeta;
  isHideCreate?: boolean;
  filter?: IFilterField[];
  refetch?: () => void;
}

const TableContent = (props: IProps) => {
  const {
    currentPage,
    customRender,
    widthArr,
    name,
    handleDelete,
    handlePressAction,
    rows,
    setOpenModal,
    isFetching,
    sortOrder,
    setSortOrder,
    sortField,
    setSortField,
    fields,
    meta,
    setCurrentPage,
    isHideCreate,
    filter,
    refetch,
  } = props;

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 10 }}>
      <View style={styles.tableHeader}>
        <View style={styles.titleRow}>
          <Text style={styles.tableTitle}>List {name.toLowerCase()}</Text>
          {refetch && (
            <TouchableOpacity
              style={styles.refetchButton}
              onPress={refetch}
              disabled={isFetching}
            >
              <FontAwesome6 name="rotate" size={14} color={colors.primary} />
              <Text style={styles.refetchText}>Refresh</Text>
            </TouchableOpacity>
          )}
        </View>
        {!isHideCreate && (
          <CreateButton
            text={`Create ${name.toLowerCase()}`}
            onPress={() => setOpenModal && setOpenModal(true)}
          />
        )}
      </View>
      {filter && <TableFilter fields={filter} />}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView keyboardShouldPersistTaps="handled" horizontal={true}>
          <View>
            <TableHeader
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              sortField={sortField}
              setSortField={setSortField}
              state={fields}
            />
            {isFetching ? (
              <View style={styles.spinner}>
                <LoadingSpinner size={50} color={colors.primary} />
              </View>
            ) : (
              <TableData
                currentPage={currentPage}
                widthArr={widthArr}
                rows={rows}
                table={name}
                handleDelete={handleDelete}
                handlePressAction={handlePressAction}
                customRender={customRender}
              />
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {!isFetching && (
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          meta={meta}
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  dataWrapper: { marginTop: -1 },
  tableHeader: {
    marginVertical: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  tableTitle: {
    color: colors.primary,
    fontWeight: "600",
    fontSize: fontSize.base,
  },
  refetchButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 6,
  },
  refetchText: {
    color: colors.primary,
    fontSize: fontSize.sm,
    fontWeight: "500",
  },
  spinner: {
    alignItems: "center",
    marginTop: 150,
  },
});
export default TableContent;
