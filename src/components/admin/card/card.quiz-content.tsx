import { message } from "@/components/share/message-provider";
import { colors } from "@/constants/tokens";
import { EMPTY_GUID, REACT_BACKEND_URL } from "@/constants/utils";
import { useUploadSingleFileMutation } from "@/redux/api/fileApi";
import { IContent, IQuestion } from "@/types/backend";
import { createEmptyQuestion } from "@/utils/quiz-content";
import { FontAwesome6 } from "@expo/vector-icons";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  LayoutChangeEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import QuestionCard from "./card.quiz-question";

interface IProps {
  content: IContent;
  contentIndex: number;
  onChange: (content: IContent) => void;
  onDelete: () => void;
}

const ContentCard = ({ content, contentIndex, onChange, onDelete }: IProps) => {
  const [progressWidth, setProgressWidth] = useState(0);
  const [isUploadingAudio, setIsUploadingAudio] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isQuestionsCollapsed, setIsQuestionsCollapsed] = useState(true);

  const [upload] = useUploadSingleFileMutation();

  const audioSource = content.audioUrl
    ? {
        uri: `${REACT_BACKEND_URL}/uploads/audio/content/${content.audioUrl}`,
      }
    : null;

  const player = useAudioPlayer(audioSource);
  const status = useAudioPlayerStatus(player);

  const isPlaying = status.playing;
  const audioPosition = status.currentTime * 1000;
  const audioDuration = status.duration * 1000;

  useEffect(() => {
    if (
      status.duration > 0 &&
      status.currentTime >= status.duration &&
      !status.playing
    ) {
      player.seekTo(0);
    }
  }, [status.currentTime, status.duration, status.playing]);

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const updateContent = (changes: Partial<IContent>) => {
    onChange({
      ...content,
      ...changes,
    });
  };

  const updateQuestion = (questionIndex: number, question: IQuestion) => {
    onChange({
      ...content,
      questions: content.questions.map((item, index) =>
        index === questionIndex ? question : item
      ),
    });
  };

  const deleteQuestion = (questionIndex: number) => {
    onChange({
      ...content,
      questions: content.questions.filter(
        (_, index) => index !== questionIndex
      ),
    });
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Please allow access to your photos to select an image."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (result.canceled) {
      return;
    }

    const asset = result.assets[0];

    updateContent({
      image: asset.uri,
    });

    const file = {
      uri: asset.uri,
      name: "content-image.jpg",
      type: asset.mimeType ?? "image/jpeg",
    };

    const response = await upload({
      file,
      folder_type: "content",
      fileType: "Image",
    }).unwrap();

    const fileName = response?.result?.fileName;

    if (!fileName) {
      message.error(response.message);
      updateContent({
        image: "",
      });
      return;
    }

    updateContent({
      image: fileName,
    });
  };

  const pickAudio = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "audio/*",
      copyToCacheDirectory: true,
      multiple: false,
    });

    if (result.canceled) {
      return;
    }

    const file = result.assets[0];

    updateContent({
      audioUrl: file.uri,
    });

    const extension = file.name.split(".").pop()?.toLowerCase();

    const mimeTypes: Record<string, string> = {
      mp3: "audio/mpeg",
      wav: "audio/wav",
      ogg: "audio/ogg",
    };

    setIsUploadingAudio(true);

    const response = await upload({
      file: {
        uri: file.uri,
        name: file.name,
        type: file.mimeType ?? mimeTypes[extension ?? ""] ?? "audio/mpeg",
      },
      folder_type: "content",
      fileType: "Audio",
    }).unwrap();

    setIsUploadingAudio(false);

    const fileName = response?.result?.fileName;

    if (!fileName) {
      message.error(response.message);
      return;
    }

    updateContent({
      audioUrl: fileName,
    });
  };

  const getFileName = (uri: string) => {
    const parts = uri.split("/");
    return decodeURIComponent(parts[parts.length - 1] || "Audio file");
  };

  const ImagePreview = ({ source }: { source: string }) => {
    const uri =
      source.startsWith("file://") || source.startsWith("content://")
        ? source
        : `${REACT_BACKEND_URL}/uploads/images/content/${source}`;

    return <Image source={{ uri }} style={styles.quizImage} />;
  };

  const toggleAudio = () => {
    if (!content.audioUrl) {
      return;
    }
    try {
      if (status.playing) {
        player.pause();
      } else {
        player.play();
      }
    } catch (error) {
      console.error("Audio playback error:", error);
      message.error("Failed to play audio");
    }
  };

  const handleSeek = (event: NativeSyntheticEvent<any>) => {
    if (!audioDuration || !progressWidth) {
      return;
    }

    const touchX = Math.max(
      0,
      Math.min(event.nativeEvent.locationX, progressWidth)
    );

    const progress = touchX / progressWidth;

    const newTime = progress * status.duration;

    player.seekTo(newTime);
  };

  return (
    <View style={styles.contentCard}>
      <View
        style={[styles.cardHeader, isCollapsed && styles.cardHeaderCollapsed]}
      >
        <TouchableOpacity
          style={styles.cardHeaderContent}
          activeOpacity={0.7}
          onPress={() => setIsCollapsed((prev) => !prev)}
        >
          <View style={styles.cardTitleRow}>
            <FontAwesome6
              name={isCollapsed ? "chevron-right" : "chevron-down"}
              size={13}
              color="#888"
            />

            <View>
              <Text style={styles.cardTitle}>Content {contentIndex + 1}</Text>

              <Text style={styles.cardSubtitle}>
                {content.questions.length} question
                {content.questions.length !== 1 ? "s" : ""}
              </Text>
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={onDelete}>
          <FontAwesome6 name="trash" size={16} color="#ff4d4f" />
        </TouchableOpacity>
      </View>
      {!isCollapsed && (
        <>
          <Text style={styles.label}>Instruction</Text>
          <TextInput
            value={content.instruction}
            onChangeText={(value) => updateContent({ instruction: value })}
            placeholder="Enter instruction"
            placeholderTextColor="#666"
            style={styles.input}
            multiline
          />
          <Text style={styles.sectionTitle}>Content Material</Text>
          {/* Passage */}
          <View style={styles.mediaSection}>
            <View style={styles.mediaHeader}>
              <View style={styles.mediaTitleRow}>
                <FontAwesome6
                  name="file-lines"
                  size={15}
                  color={colors.primary}
                />

                <Text style={styles.mediaTitle}>Passage</Text>
              </View>
            </View>

            <TextInput
              value={content.passage ?? ""}
              onChangeText={(value) => updateContent({ passage: value })}
              placeholder="Enter reading passage..."
              placeholderTextColor="#666"
              style={[styles.input, styles.passageInput]}
              multiline
              textAlignVertical="top"
            />
          </View>
          {/* Image */}
          <View style={styles.mediaSection}>
            <View style={styles.mediaHeader}>
              <View style={styles.mediaTitleRow}>
                <FontAwesome6 name="image" size={15} color={colors.primary} />

                <Text style={styles.mediaTitle}>Image</Text>
              </View>

              {content.image ? (
                <TouchableOpacity
                  onPress={() =>
                    updateContent({
                      image: "",
                    })
                  }
                >
                  <Text style={styles.removeMediaText}>Remove</Text>
                </TouchableOpacity>
              ) : null}
            </View>

            <TouchableOpacity
              style={styles.imagePicker}
              activeOpacity={0.8}
              onPress={pickImage}
            >
              {content.image ? (
                <ImagePreview source={content.image} />
              ) : (
                <View style={styles.emptyMedia}>
                  <FontAwesome6 name="image" size={28} color="#666" />

                  <Text style={styles.emptyMediaText}>Add an image</Text>

                  <Text style={styles.mediaHint}>Recommended: 16:9</Text>
                </View>
              )}

              <View style={styles.cameraButton}>
                <FontAwesome6 name="camera" size={14} color="#fff" />
              </View>
            </TouchableOpacity>
          </View>
          {/* Audio */}
          <View style={styles.mediaSection}>
            <View style={styles.mediaHeader}>
              <View style={styles.mediaTitleRow}>
                <FontAwesome6
                  name="volume-high"
                  size={15}
                  color={colors.primary}
                />

                <Text style={styles.mediaTitle}>Audio</Text>
              </View>

              {content.audioUrl && !isUploadingAudio ? (
                <TouchableOpacity
                  onPress={() =>
                    updateContent({
                      audioUrl: "",
                    })
                  }
                >
                  <Text style={styles.removeMediaText}>Remove</Text>
                </TouchableOpacity>
              ) : null}
            </View>

            {isUploadingAudio ? (
              <View style={styles.audioPicker}>
                <ActivityIndicator size="small" color={colors.primary} />
                <View style={styles.audioInfo}>
                  <Text style={styles.audioTitle}>Uploading audio...</Text>
                  <Text style={styles.audioSubtitle}>Please wait</Text>
                </View>
              </View>
            ) : content.audioUrl ? (
              <View style={styles.audioPlayer}>
                <TouchableOpacity
                  style={styles.playButton}
                  activeOpacity={0.8}
                  onPress={toggleAudio}
                >
                  <FontAwesome6
                    name={isPlaying ? "pause" : "play"}
                    size={16}
                    color="#fff"
                  />
                </TouchableOpacity>

                <View style={styles.audioInfo}>
                  <TouchableOpacity activeOpacity={0.8} onPress={pickAudio}>
                    <Text style={styles.audioTitle} numberOfLines={1}>
                      {getFileName(content.audioUrl)}
                    </Text>
                  </TouchableOpacity>

                  <View style={styles.audioProgressContainer}>
                    <TouchableOpacity
                      activeOpacity={1}
                      style={styles.audioProgressBackground}
                      onPress={handleSeek}
                      onLayout={(event: LayoutChangeEvent) => {
                        setProgressWidth(event.nativeEvent.layout.width);
                      }}
                    >
                      <View
                        style={[
                          styles.audioProgress,
                          {
                            width:
                              audioDuration > 0
                                ? `${Math.min(
                                    (audioPosition / audioDuration) * 100,
                                    100
                                  )}%`
                                : "0%",
                          },
                        ]}
                      />
                    </TouchableOpacity>

                    <Text style={styles.audioTime}>
                      {formatTime(audioPosition)} / {formatTime(audioDuration)}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  disabled={isUploadingAudio}
                  style={{ marginLeft: 12 }}
                  onPress={pickAudio}
                >
                  <FontAwesome6
                    name="rotate"
                    size={14}
                    color={colors.primary}
                  />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.audioPicker}
                activeOpacity={0.8}
                onPress={pickAudio}
              >
                <View style={styles.audioIcon}>
                  <FontAwesome6 name="music" size={18} color={colors.primary} />
                </View>

                <View style={styles.audioInfo}>
                  <Text style={styles.audioTitle}>Add audio</Text>

                  <Text style={styles.audioSubtitle}>MP3, WAV or OGG</Text>
                </View>

                <FontAwesome6 name="chevron-right" size={13} color="#666" />
              </TouchableOpacity>
            )}
          </View>
          <View>
            <TouchableOpacity
              style={styles.questionsHeader}
              activeOpacity={0.7}
              onPress={() => setIsQuestionsCollapsed((prev) => !prev)}
            >
              <View style={styles.questionsTitleRow}>
                <FontAwesome6
                  name={isQuestionsCollapsed ? "chevron-right" : "chevron-down"}
                  size={13}
                  color="#888"
                />

                <Text style={styles.sectionTitle}>Questions</Text>

                <View style={styles.questionCountBadge}>
                  <Text style={styles.questionCountText}>
                    {content.questions.length}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
            {!isQuestionsCollapsed && (
              <>
                {content.questions.map((question, questionIndex) => (
                  <QuestionCard
                    key={
                      question.id && question.id !== EMPTY_GUID
                        ? question.id
                        : `question-${questionIndex}`
                    }
                    question={question}
                    questionIndex={questionIndex}
                    onChange={(updatedQuestion) =>
                      updateQuestion(questionIndex, updatedQuestion)
                    }
                    onDelete={() => deleteQuestion(questionIndex)}
                  />
                ))}
                <TouchableOpacity
                  style={styles.addQuestionButton}
                  onPress={() => {
                    onChange({
                      ...content,
                      questions: [...content.questions, createEmptyQuestion()],
                    });
                  }}
                >
                  <FontAwesome6 name="plus" size={13} color={colors.primary} />
                  <Text style={styles.addQuestionText}>Add question</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cardHeaderContent: {
    flex: 1,
  },

  cardHeaderCollapsed: {
    marginBottom: 0,
  },

  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  cardTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },

  cardSubtitle: {
    color: "#777",
    fontSize: 12,
    marginTop: 3,
  },

  audioPlayer: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#202020",
    borderWidth: 1,
    borderColor: "#383838",
  },

  playButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  audioInfo: {
    flex: 1,
    marginLeft: 12,
  },

  audioTitle: {
    color: "#ddd",
    fontSize: 13,
    fontWeight: "600",
  },

  audioProgressContainer: {
    marginTop: 7,
  },

  audioProgressBackground: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#444",
    overflow: "hidden",
  },

  audioProgress: {
    height: "100%",
    backgroundColor: colors.primary,
  },

  audioTime: {
    color: "#777",
    fontSize: 10,
    marginTop: 4,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginVertical: 15,
  },

  mediaSection: {
    marginBottom: 14,
  },

  mediaHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  mediaTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  mediaTitle: {
    color: "#ddd",
    fontSize: 13,
    fontWeight: "600",
  },

  removeMediaText: {
    color: "#ff4d4f",
    fontSize: 11,
    fontWeight: "600",
  },

  passageInput: {
    minHeight: 140,
  },

  imagePicker: {
    width: "100%",
    height: 160,
    borderRadius: 10,
    overflow: "hidden",
    backgroundColor: "#202020",
    borderWidth: 1,
    borderColor: "#383838",
    position: "relative",
  },

  quizImage: {
    width: "100%",
    height: "100%",
  },

  emptyMedia: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  emptyMediaText: {
    color: "#999",
    fontSize: 13,
    fontWeight: "600",
  },

  mediaHint: {
    color: "#666",
    fontSize: 11,
  },

  cameraButton: {
    position: "absolute",
    right: 10,
    bottom: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#181818",
  },

  audioPicker: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#202020",
    borderWidth: 1,
    borderColor: "#383838",
  },

  audioIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#3a171a",
    alignItems: "center",
    justifyContent: "center",
  },

  audioSubtitle: {
    color: "#666",
    fontSize: 11,
    marginTop: 3,
  },

  contentCard: {
    backgroundColor: "#181818",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#292929",
  },

  label: {
    color: "#bbb",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 7,
    marginTop: 12,
  },

  input: {
    backgroundColor: "#242424",
    borderWidth: 1,
    borderColor: "#343434",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    color: "#fff",
    fontSize: 14,
  },

  addQuestionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 10,
    marginTop: 4,
  },

  addQuestionText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "600",
  },

  questionsHeader: {
    marginBottom: 10,
  },

  questionsTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  questionCountBadge: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: 11,
    backgroundColor: "#292929",
    alignItems: "center",
    justifyContent: "center",
  },

  questionCountText: {
    color: "#999",
    fontSize: 11,
    fontWeight: "600",
  },
});

export default ContentCard;
