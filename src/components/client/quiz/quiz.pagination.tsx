import { FontAwesome6 } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

const QuizPagination = ({
  currentPage,
  totalPages,
  isFetching,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  isFetching: boolean;
  onPageChange: (page: number) => void;
}) => {
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <View style={styles.pagination}>
      {/* First page */}
      <Pressable
        disabled={isFirstPage || isFetching}
        onPress={() => onPageChange(1)}
        style={styles.pageButton}
      >
        <FontAwesome6
          name="angles-left"
          size={12}
          color={isFirstPage ? "#444" : "#fff"}
        />
      </Pressable>

      {/* Previous */}
      <Pressable
        disabled={isFirstPage || isFetching}
        onPress={() => onPageChange(currentPage - 1)}
        style={styles.pageButton}
      >
        <FontAwesome6
          name="chevron-left"
          size={12}
          color={isFirstPage ? "#444" : "#fff"}
        />
      </Pressable>

      {/* Current page */}
      <Text style={styles.pageText}>
        {currentPage} / {totalPages}
      </Text>

      {/* Next */}
      <Pressable
        disabled={isLastPage || isFetching}
        onPress={() => onPageChange(currentPage + 1)}
        style={styles.pageButton}
      >
        <FontAwesome6
          name="chevron-right"
          size={12}
          color={isLastPage ? "#444" : "#fff"}
        />
      </Pressable>

      {/* Last page */}
      <Pressable
        disabled={isLastPage || isFetching}
        onPress={() => onPageChange(totalPages)}
        style={styles.pageButton}
      >
        <FontAwesome6
          name="angles-right"
          size={12}
          color={isLastPage ? "#444" : "#fff"}
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  pagination: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginBottom: 70,
  },

  pageButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#202020",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#292929",
  },

  pageText: {
    minWidth: 55,
    textAlign: "center",
    color: "#aaa",
    fontSize: 13,
    fontWeight: "700",
  },
});

export default QuizPagination;
