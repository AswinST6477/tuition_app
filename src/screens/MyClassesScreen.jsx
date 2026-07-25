import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const MyClassesScreen = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchText, setSearchText] = useState("");

  const filters = [
    { id: "all", label: "All" },
    { id: "ongoing", label: "Ongoing" },
    { id: "completed", label: "Completed" },
    { id: "saved", label: "Saved" },
  ];

  const classes = [
    {
      id: "1",
      title: "React Native Basics",
      tutor: "David Kim",
      image: "👨‍💻",
      color: "#0EA5E9",
      progress: 0.65,
      lessonsCompleted: 10,
      totalLessons: 15,
      status: "ongoing",
      nextLesson: "State Management with Hooks",
    },
    {
      id: "2",
      title: "UI Design Fundamentals",
      tutor: "Sarah Johnson",
      image: "👩‍🎨",
      color: "#6366F1",
      progress: 1,
      lessonsCompleted: 12,
      totalLessons: 12,
      status: "completed",
      nextLesson: null,
    },
    {
      id: "3",
      title: "SEO Mastery",
      tutor: "Emma Wilson",
      image: "👩‍💼",
      color: "#F59E0B",
      progress: 0.3,
      lessonsCompleted: 3,
      totalLessons: 10,
      status: "ongoing",
      nextLesson: "Keyword Research Deep Dive",
    },
    {
      id: "4",
      title: "Python for Data Science",
      tutor: "Lisa Park",
      image: "👩‍🔬",
      color: "#10B981",
      progress: 0,
      lessonsCompleted: 0,
      totalLessons: 14,
      status: "saved",
      nextLesson: null,
    },
    {
      id: "5",
      title: "Advanced Prototyping",
      tutor: "Sarah Johnson",
      image: "👩‍🎨",
      color: "#6366F1",
      progress: 1,
      lessonsCompleted: 8,
      totalLessons: 8,
      status: "completed",
      nextLesson: null,
    },
  ];

  const filteredClasses =
    activeFilter === "all"
      ? classes
      : classes.filter((c) => c.status === activeFilter);

  const searchedClasses = filteredClasses.filter(
    (c) =>
      c.title.toLowerCase().includes(searchText.toLowerCase()) ||
      c.tutor.toLowerCase().includes(searchText.toLowerCase())
  );

  const ongoingCount = classes.filter((c) => c.status === "ongoing").length;
  const completedCount = classes.filter((c) => c.status === "completed").length;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Classes</Text>
          <Text style={styles.headerSubtitle}>
            {ongoingCount} ongoing · {completedCount} completed
          </Text>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color="#94A3B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search your classes..."
            placeholderTextColor="#94A3B8"
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText("")}>
              <Ionicons name="close-circle" size={18} color="#CBD5E1" />
            </TouchableOpacity>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <TouchableOpacity
                key={filter.id}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => setActiveFilter(filter.id)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isActive && styles.filterChipTextActive,
                  ]}
                >
                  {filter.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.classList}>
          {searchedClasses.length > 0 ? (
            searchedClasses.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.classCard}
                activeOpacity={0.9}
              >
                <View style={styles.classCardTop}>
                  <View
                    style={[
                      styles.classAvatar,
                      { backgroundColor: item.color + "1A" },
                    ]}
                  >
                    <Text style={styles.classAvatarEmoji}>{item.image}</Text>
                  </View>
                  <View style={styles.classInfo}>
                    <Text style={styles.classTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={styles.classTutor}>by {item.tutor}</Text>
                  </View>
                  {item.status === "completed" && (
                    <View style={styles.completedBadge}>
                      <Ionicons name="checkmark" size={12} color="#16A34A" />
                    </View>
                  )}
                  {item.status === "saved" && (
                    <Ionicons name="bookmark" size={18} color="#F59E0B" />
                  )}
                </View>

                {item.status !== "saved" && (
                  <>
                    <View style={styles.progressBarTrack}>
                      <View
                        style={[
                          styles.progressBarFill,
                          {
                            width: `${item.progress * 100}%`,
                            backgroundColor:
                              item.status === "completed"
                                ? "#10B981"
                                : "#4F46E5",
                          },
                        ]}
                      />
                    </View>
                    <View style={styles.classCardBottom}>
                      <Text style={styles.progressText}>
                        {item.lessonsCompleted}/{item.totalLessons} lessons
                      </Text>
                      <Text style={styles.progressPercent}>
                        {Math.round(item.progress * 100)}%
                      </Text>
                    </View>
                    {item.nextLesson && (
                      <View style={styles.nextLessonRow}>
                        <Ionicons
                          name="play-circle"
                          size={14}
                          color="#4F46E5"
                        />
                        <Text style={styles.nextLessonText} numberOfLines={1}>
                          Next: {item.nextLesson}
                        </Text>
                      </View>
                    )}
                  </>
                )}

                {item.status === "saved" && (
                  <TouchableOpacity
                    style={styles.startBtn}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.startBtnText}>Start Class</Text>
                    <Ionicons name="arrow-forward" size={14} color="#4F46E5" />
                  </TouchableOpacity>
                )}
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconWrap}>
                <Ionicons name="school-outline" size={32} color="#94A3B8" />
              </View>
              <Text style={styles.emptyTitle}>No classes found</Text>
              <Text style={styles.emptySubtitle}>
                Try a different filter or search term.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#64748B",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#EEF2F6",
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#0F172A",
  },
  filterRow: {
    gap: 10,
    marginBottom: 20,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  filterChipActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
  },
  filterChipTextActive: {
    color: "#FFFFFF",
  },
  classList: {
    gap: 12,
  },
  classCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  classCardTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  classAvatar: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  classAvatarEmoji: {
    fontSize: 22,
  },
  classInfo: {
    flex: 1,
  },
  classTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  classTutor: {
    fontSize: 12,
    color: "#64748B",
  },
  completedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
  },
  progressBarTrack: {
    height: 6,
    backgroundColor: "#F1F5F9",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressBarFill: {
    height: 6,
    borderRadius: 3,
  },
  classCardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  progressText: {
    fontSize: 12,
    color: "#64748B",
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0F172A",
  },
  nextLessonRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    gap: 6,
  },
  nextLessonText: {
    flex: 1,
    fontSize: 12,
    color: "#4F46E5",
    fontWeight: "600",
  },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEF2FF",
    borderRadius: 12,
    paddingVertical: 10,
    gap: 6,
  },
  startBtnText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#4F46E5",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 50,
  },
  emptyIconWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: "#94A3B8",
    textAlign: "center",
    paddingHorizontal: 40,
  },
});

export default MyClassesScreen;
