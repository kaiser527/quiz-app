import { colors, fontSize } from "@/constants/tokens";
import { FontAwesome6 } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Accordion from "react-native-collapsible/Accordion";

interface ISelectOption {
  label: string;
  value: string;
}

export interface IFilterField {
  name: string;
  type: "text" | "select" | "date-range";
  value: string;
  placeholder?: string;
  onChange: (v: string) => void;
  options?: ISelectOption[];
}

interface IProps {
  fields?: IFilterField[];
}

const TableFilter = (props: IProps) => {
  const [activeSections, setActiveSections] = useState<number[]>([]);

  const SECTIONS = [{ title: "Filter Options" }];

  return (
    <Accordion
      sections={SECTIONS}
      activeSections={activeSections}
      expandMultiple={false}
      renderHeader={(section, _, isActive) => (
        <View style={styles.accordionHeader}>
          <Text style={styles.accordionTitle}>{section.title}</Text>
          <Text style={styles.accordionArrow}>{isActive ? "▲" : "▼"}</Text>
        </View>
      )}
      renderContent={() => <FilterContent {...props} />}
      onChange={setActiveSections}
    />
  );
};

const FilterContent = (props: IProps) => {
  const { fields } = props;

  const [openSelect, setOpenSelect] = useState<string | null>(null);
  const [datePicker, setDatePicker] = useState<{
    field: IFilterField;
    type: "start" | "end";
  } | null>(null);

  const parseDateRange = (value: string) => {
    if (!value) {
      return { start: null, end: null };
    }
    const [start, end] = value.split(",");
    return {
      start: start ? new Date(start) : null,
      end: end ? new Date(end) : null,
    };
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  return (
    <View style={styles.wrapper}>
      {fields?.map((item, index) => {
        const selectedOption = item.options?.find(
          (option) => option.value === item.value
        );
        const { start, end } = parseDateRange(item.value);

        return (
          <View style={styles.container} key={`${item.name}-${index}`}>
            <Text style={styles.label}>{item.name}</Text>
            {item.type === "date-range" ? (
              <>
                <View style={styles.dateRangeRow}>
                  <TouchableOpacity
                    style={styles.dateButton}
                    onPress={() =>
                      setDatePicker({
                        field: item,
                        type: "start",
                      })
                    }
                  >
                    <Text
                      style={[
                        styles.dateText,
                        !start && styles.placeholderText,
                      ]}
                    >
                      {start ? formatDate(start) : "Start date"}
                    </Text>
                  </TouchableOpacity>
                  <Text style={styles.dateSeparator}>→</Text>
                  <TouchableOpacity
                    style={styles.dateButton}
                    onPress={() =>
                      setDatePicker({
                        field: item,
                        type: "end",
                      })
                    }
                  >
                    <Text
                      style={[styles.dateText, !end && styles.placeholderText]}
                    >
                      {end ? formatDate(end) : "End date"}
                    </Text>
                  </TouchableOpacity>
                  {item.value && (
                    <TouchableOpacity
                      onPress={() => item.onChange("")}
                      style={styles.clearDateButton}
                    >
                      <FontAwesome6 name="xmark" size={13} color="#8c8c8c" />
                    </TouchableOpacity>
                  )}
                </View>
                {datePicker?.field.name === item.name && (
                  <DateTimePicker
                    value={
                      datePicker.type === "start"
                        ? start ?? new Date()
                        : end ?? start ?? new Date()
                    }
                    themeVariant="dark"
                    onValueChange={(event, selectedDate) => {
                      setDatePicker(null);
                      if (!selectedDate) return;
                      const current = parseDateRange(item.value);
                      if (datePicker.type === "start") {
                        item.onChange(
                          `${formatDate(selectedDate)},${
                            current.end ? formatDate(current.end) : ""
                          }`
                        );
                      } else {
                        item.onChange(
                          `${
                            current.start ? formatDate(current.start) : ""
                          },${formatDate(selectedDate)}`
                        );
                      }
                    }}
                  />
                )}
              </>
            ) : item.type === "select" ? (
              <>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.select}
                  onPress={() =>
                    setOpenSelect(openSelect === item.name ? null : item.name)
                  }
                >
                  <Text
                    style={[
                      styles.selectText,
                      !selectedOption && styles.placeholderText,
                    ]}
                  >
                    {selectedOption?.label ??
                      item.placeholder ??
                      `Select ${item.name}`}
                  </Text>
                  <FontAwesome6
                    name={
                      openSelect === item.name ? "chevron-up" : "chevron-down"
                    }
                    size={11}
                    color="#8c8c8c"
                  />
                </TouchableOpacity>
                {openSelect === item.name && (
                  <View style={styles.options}>
                    {item.options?.map((option) => (
                      <TouchableOpacity
                        key={option.value}
                        style={[
                          styles.option,
                          option.value === item.value && styles.selectedOption,
                        ]}
                        onPress={() => {
                          item.onChange(option.value);
                          setOpenSelect(null);
                        }}
                      >
                        <Text style={styles.optionText}>{option.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </>
            ) : (
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={item.value}
                  placeholder={item.placeholder || `Enter ${item.name}`}
                  placeholderTextColor="#8c8c8c"
                  onChangeText={item.onChange}
                />
                {item.value.length > 0 && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.clearButton}
                    onPress={() => item.onChange("")}
                  >
                    <FontAwesome6 name="xmark" size={13} color="#8c8c8c" />
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 20,
    marginLeft: 18.5,
  },
  rangePickerWrapper: {
    marginBottom: 20,
    paddingHorizontal: 19,
    marginTop: -4,
  },
  dateRangeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dateButton: {
    flex: 1,
    height: 33,
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    paddingHorizontal: 10,
    justifyContent: "center",
  },
  dateText: {
    color: "#f0f0f0",
    fontSize: fontSize.xs,
  },
  dateSeparator: {
    color: "#8c8c8c",
  },
  clearDateButton: {
    padding: 5,
  },
  container: {
    width: 170,
    backgroundColor: "#1a1a1a",
    paddingTop: 6,
    paddingBottom: 12,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  label: {
    color: colors.primary,
    fontSize: fontSize.xs + 0.5,
    fontWeight: "600",
    marginBottom: 6,
  },
  inputWrapper: {
    position: "relative",
    justifyContent: "center",
  },
  select: {
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 33,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectText: {
    color: "#f0f0f0",
    fontSize: fontSize.xs,
  },
  placeholderText: {
    color: "#8c8c8c",
  },
  options: {
    marginTop: 4,
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    overflow: "hidden",
  },
  option: {
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  selectedOption: {
    backgroundColor: "#3A171A",
  },
  optionText: {
    color: "#f0f0f0",
    fontSize: fontSize.xs,
  },
  input: {
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingRight: 28,
    paddingVertical: 8,
    fontSize: fontSize.xs,
    color: "#f0f0f0",
    height: 33,
  },
  clearButton: {
    position: "absolute",
    right: 10,
    top: "55%",
    transform: [{ translateY: -8 }],
  },
  popupWrapper: {
    marginTop: 10,
    backgroundColor: "#1a1a1a",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333",
    overflow: "hidden",
  },
  closeIcon: {
    position: "absolute",
    top: 75,
    zIndex: 20,
    right: 8,
    padding: 6,
  },
  dateInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#141414",
    borderColor: "#333",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 35,
    flex: 1,
  },
  dateInputText: {
    flex: 1,
    fontSize: fontSize.xs,
  },
  accordionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1a1a1a",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginHorizontal: 10,
    marginBottom: 20,
  },
  accordionTitle: {
    color: colors.primary,
    fontSize: fontSize.sm - 1,
    fontWeight: "600",
  },
  accordionArrow: {
    color: colors.primary,
    fontSize: fontSize.sm - 1,
  },
});

export default TableFilter;
