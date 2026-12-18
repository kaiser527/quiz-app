import { colors, fontSize } from "@/constants/tokens";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

type MessageType = "success" | "error" | "warning" | "info";

type MessageItem = {
  id: number;
  type: MessageType;
  content: string;
};

type MessageContextType = {
  show: (type: MessageType, content: string, duration?: number) => void;
  success: (content: string, duration?: number) => void;
  error: (content: string, duration?: number) => void;
  warning: (content: string, duration?: number) => void;
  info: (content: string, duration?: number) => void;
  destroy: () => void;
};

let messageApi: MessageContextType | null = null;

export const message = {
  show: (type: MessageType, content: string, duration?: number) => {
    messageApi?.show(type, content, duration);
  },

  success: (content: string, duration?: number) => {
    messageApi?.success(content, duration);
  },

  error: (content: string, duration?: number) => {
    messageApi?.error(content, duration);
  },

  warning: (content: string, duration?: number) => {
    messageApi?.warning(content, duration);
  },

  info: (content: string, duration?: number) => {
    messageApi?.info(content, duration);
  },

  destroy: () => {
    messageApi?.destroy();
  },
};

export function MessageProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const idRef = useRef(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const remove = useCallback((id: number) => {
    setMessages((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const show = useCallback(
    (type: MessageType, content: string, duration = 3000) => {
      const id = ++idRef.current;

      setMessages((prev) => [
        ...prev,
        {
          id,
          type,
          content,
        },
      ]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          remove(id);
        }, duration);

        timersRef.current.push(timer);
      }
    },
    [remove]
  );

  const success = useCallback(
    (content: string, duration?: number) => {
      show("success", content, duration);
    },
    [show]
  );

  const error = useCallback(
    (content: string, duration?: number) => {
      show("error", content, duration);
    },
    [show]
  );

  const warning = useCallback(
    (content: string, duration?: number) => {
      show("warning", content, duration);
    },
    [show]
  );

  const info = useCallback(
    (content: string, duration?: number) => {
      show("info", content, duration);
    },
    [show]
  );

  const destroy = useCallback(() => {
    setMessages([]);
  }, []);

  useEffect(() => {
    messageApi = {
      show,
      success,
      error,
      warning,
      info,
      destroy,
    };

    return () => {
      messageApi = null;

      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [show, success, error, warning, info, destroy]);

  return (
    <>
      {children}

      <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
        <View pointerEvents="box-none" style={styles.container}>
          {messages.map((item) => (
            <MessageToast key={item.id} item={item} onRemove={remove} />
          ))}
        </View>
      </View>
    </>
  );
}

function MessageToast({
  item,
  onRemove,
}: {
  item: MessageItem;
  onRemove: (id: number) => void;
}) {
  const translateY = useRef(new Animated.Value(-30)).current;

  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }),

      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY]);

  useEffect(() => {
    return () => {
      // Prevent animation callbacks from
      // trying to update an unmounted component.
    };
  }, []);

  const icon = {
    success: "✓",
    error: "×",
    warning: "!",
    info: "i",
  }[item.type];

  return (
    <Animated.View
      style={[
        styles.message,
        {
          opacity,
          transform: [
            {
              translateY,
            },
          ],
        },
      ]}
    >
      <View style={[styles.icon, styles[`icon_${item.type}`]]}>
        <Text style={styles.iconText}>{icon}</Text>
      </View>

      <Text style={styles.text}>{item.content}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 60,
    left: 16,
    right: 16,

    alignItems: "center",
    gap: 8,

    zIndex: 9999,
    elevation: 9999,
  },

  message: {
    minHeight: 48,
    maxWidth: "95%",

    paddingVertical: 12,
    paddingHorizontal: 16,

    borderRadius: 10,
    backgroundColor: "#1a1a1a",

    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,

    elevation: 5,
  },

  icon: {
    width: 24,
    height: 24,

    borderRadius: 12,

    alignItems: "center",
    justifyContent: "center",

    marginRight: 10,
  },

  icon_success: {
    backgroundColor: "#52c41a",
  },

  icon_error: {
    backgroundColor: "#ff4d4f",
  },

  icon_warning: {
    backgroundColor: "#faad14",
  },

  icon_info: {
    backgroundColor: "#1677ff",
  },

  iconText: {
    color: colors.text,
    fontSize: fontSize.sm,
    fontWeight: "700",
  },

  text: {
    flexShrink: 1,

    fontSize: 14,
    lineHeight: 20,

    color: colors.inputColor,
  },
});
