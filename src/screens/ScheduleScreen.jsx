import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const ScheduleScreen = () => {
  const [selectedTab, setSelectedTab] = useState("upcoming");
  const [selectedDate, setSelectedDate] = useState("Today");

  const dateStrip = [
    { id: "1", day: "Mon", date: "22", label: "Today" },
    { id: "2", day: "Tue", date: "23", label: "Tomorrow" },
    { id: "3", day: "Wed", date: "24", label: "Wed" },
    { id: "4", day: "Thu", date: "25", label: "Thu" },
    { id: "5", day: "Fri", date: "26", label: "Fri" },
    { id: "6", day: "Sat", date: "27", label: "Sat" },
  ];

  const upcomingClasses = [
    {
      id: "1",
      subject: "React Native",
      tutor: "David Kim",
      image: "👨‍💻",
      color: "#0EA5E9",
      time: "10:00 AM",
      duration: "60 min",
      type: "1-on-1",
      status: "confirmed",
    },
    {
      id: "2",
      subject: "UI/UX Design",
      tutor: "Sarah Johnson",
      image: "👩‍🎨",
      color: "#6366F1",
      time: "2:00 PM",
      duration: "45 min",
      type: "Group",
      status: "confirmed",
    },
    {
      id: "3",
      subject: "Data Science",
      tutor: "Lisa Park",
      image: "👩‍🔬",
      color: "#10B981",
      time: "5:30 PM",
      duration: "60 min",
      type: "1-on-1",
      status: "pending",
    },
  ];

  const completedClasses = [
    {
      id: "4",
      subject: "Digital Marketing",
      tutor: "Emma Wilson",
      image: "👩‍💼",
      color: "#F59E0B",
      time: "9:00 AM",
      duration: "60 min",
      type: "1-on-1",
      status: "completed",
    },
    {
      id: "5",
      subject: "Physics",
      tutor: "Robert Taylor",
      image: "👨‍🔬",
      color: "#F59E0B",
      time: "11:00 AM",
      duration: "45 min",
      type: "Group",
      status: "completed",
    },
  ];

  const data = selectedTab === "upcoming" ? upcomingClasses : completedClasses;

  const renderDateItem = ({ item }) => {
    const isActive = selectedDate === item.label;
    return (
      <TouchableOpacity
        style={[styles.dateChip, isActive && styles.dateChipActive]}
        activeOpacity={0.85}
        onPress={() => setSelectedDate(item.label)}
      >
        <Text
          style={[styles.dateChipDay, isActive && styles.dateChipTextActive]}
        >
          {item.day}
        </Text>
        <Text
          style={[styles.dateChipDate, isActive && styles.dateChipTextActive]}
        >
          {item.date}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderClassCard = ({ item }) => (
    <View style={styles.classCard}>
      <View style={styles.classCardTop}>
        <View
          style={[styles.classAvatar, { backgroundColor: item.color + "1A" }]}
        >
          <Text style={styles.classAvatarEmoji}>{item.image}</Text>
        </View>
        <View style={styles.classInfo}>
          <Text style={styles.classSubject}>{item.subject}</Text>
          <Text style={styles.classTutor}>with {item.tutor}</Text>
          <View style={styles.classMetaRow}>
            <View style={styles.classMetaItem}>
              <Ionicons name="time-outline" size={12} color="#64748B" />
              <Text style={styles.classMetaText}>
                {item.time} · {item.duration}
              </Text>
            </View>
          </View>
        </View>
        <View
          style={[
            styles.statusBadge,
            item.status === "confirmed" && styles.statusConfirmed,
            item.status === "pending" && styles.statusPending,
            item.status === "completed" && styles.statusCompleted,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              item.status === "confirmed" && styles.statusTextConfirmed,
              item.status === "pending" && styles.statusTextPending,
              item.status === "completed" && styles.statusTextCompleted,
            ]}
          >
            {item.status === "confirmed"
              ? "Confirmed"
              : item.status === "pending"
              ? "Pending"
              : "Completed"}
          </Text>
        </View>
      </View>

      <View style={styles.classCardBottom}>
        <View style={styles.classTypeTag}>
          <Ionicons
            name={item.type === "1-on-1" ? "person-outline" : "people-outline"}
            size={13}
            color="#4F46E5"
          />
          <Text style={styles.classTypeText}>{item.type}</Text>
        </View>

        {selectedTab === "upcoming" ? (
          <View style={styles.classActions}>
            <TouchableOpacity style={styles.rescheduleBtn} activeOpacity={0.8}>
              <Text style={styles.rescheduleBtnText}>Reschedule</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.joinBtn} activeOpacity={0.85}>
              <Ionicons name="videocam" size={14} color="#FFFFFF" />
              <Text style={styles.joinBtnText}>Join</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.rebookBtn} activeOpacity={0.85}>
            <Ionicons name="refresh" size={14} color="#4F46E5" />
            <Text style={styles.rebookBtnText}>Book Again</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.headerLabel}>Your Schedule</Text>
            <Text style={styles.headerTitle}>Classes & Sessions</Text>
          </View>
          <TouchableOpacity style={styles.calendarIcon} activeOpacity={0.7}>
            <Ionicons name="calendar-outline" size={20} color="#1E293B" />
          </TouchableOpacity>
        </View>

        <LinearGradient
          colors={["#4F46E5", "#7C3AED"]}
          style={styles.summaryCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>{upcomingClasses.length}</Text>
            <Text style={styles.summaryLabel}>Upcoming</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>{completedClasses.length}</Text>
            <Text style={styles.summaryLabel}>Completed</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>12</Text>
            <Text style={styles.summaryLabel}>Total Hours</Text>
          </View>
        </LinearGradient>

        <View style={styles.dateSection}>
          <FlatList
            horizontal
            data={dateStrip}
            renderItem={renderDateItem}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dateList}
          />
        </View>

        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === "upcoming" && styles.activeTab]}
            onPress={() => setSelectedTab("upcoming")}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === "upcoming" && styles.activeTabText,
              ]}
            >
              Upcoming
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tab,
              selectedTab === "completed" && styles.activeTab,
            ]}
            onPress={() => setSelectedTab("completed")}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === "completed" && styles.activeTabText,
              ]}
            >
              Completed
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.classList}>
          {data.length > 0 ? (
            data.map((item) => (
              <View key={item.id}>{renderClassCard({ item })}</View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconWrap}>
                <Ionicons name="calendar-outline" size={32} color="#94A3B8" />
              </View>
              <Text style={styles.emptyTitle}>No classes here yet</Text>
              <Text style={styles.emptySubtitle}>
                Your {selectedTab} sessions will show up in this tab.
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  headerLabel: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "500",
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
  },
  calendarIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  summaryCard: {
    flexDirection: "row",
    borderRadius: 20,
    padding: 20,
    marginBottom: 22,
  },
  summaryItem: {
    flex: 1,
    alignItems: "center",
  },
  summaryNumber: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
  },
  summaryDivider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.25)",
    marginVertical: 4,
  },
  dateSection: {
    marginBottom: 20,
  },
  dateList: {
    paddingRight: 20,
    gap: 10,
  },
  dateChip: {
    width: 54,
    height: 68,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  dateChipActive: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  dateChipDay: {
    fontSize: 11,
    color: "#94A3B8",
    fontWeight: "600",
    marginBottom: 4,
  },
  dateChipDate: {
    fontSize: 16,
    color: "#0F172A",
    fontWeight: "700",
  },
  dateChipTextActive: {
    color: "#FFFFFF",
  },
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 11,
  },
  activeTab: {
    backgroundColor: "#4F46E5",
  },
  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  classList: {
    gap: 12,
  },
  classCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  classCardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  classAvatar: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  classAvatarEmoji: {
    fontSize: 24,
  },
  classInfo: {
    flex: 1,
  },
  classSubject: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },
  classTutor: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 1,
    marginBottom: 6,
  },
  classMetaRow: {
    flexDirection: "row",
  },
  classMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  classMetaText: {
    fontSize: 12,
    color: "#64748B",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusConfirmed: {
    backgroundColor: "#DCFCE7",
  },
  statusPending: {
    backgroundColor: "#FEF3C7",
  },
  statusCompleted: {
    backgroundColor: "#E2E8F0",
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },
  statusTextConfirmed: {
    color: "#16A34A",
  },
  statusTextPending: {
    color: "#D97706",
  },
  statusTextCompleted: {
    color: "#475569",
  },
  classCardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  classTypeTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 5,
  },
  classTypeText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#4F46E5",
  },
  classActions: {
    flexDirection: "row",
    gap: 8,
  },
  rescheduleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  rescheduleBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
  },
  joinBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4F46E5",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  joinBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  rebookBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#EEF2FF",
    gap: 6,
  },
  rebookBtnText: {
    fontSize: 12,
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

export default ScheduleScreen;
