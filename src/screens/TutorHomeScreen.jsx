import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const TutorHomeScreen = () => {
  const stats = [
    {
      id: "1",
      label: "Today's Classes",
      value: "3",
      icon: "calendar-outline",
      color: "#4F46E5",
    },
    {
      id: "2",
      label: "Total Students",
      value: "48",
      icon: "people-outline",
      color: "#0EA5E9",
    },
    {
      id: "3",
      label: "This Month",
      value: "$1,240",
      icon: "cash-outline",
      color: "#10B981",
    },
    {
      id: "4",
      label: "Rating",
      value: "4.9",
      icon: "star-outline",
      color: "#F59E0B",
    },
  ];

  const upcomingSessions = [
    {
      id: "1",
      student: "Alex Turner",
      subject: "React Native",
      time: "10:00 AM",
      image: "🧑",
    },
    {
      id: "2",
      student: "Priya Nair",
      subject: "React Native",
      time: "2:00 PM",
      image: "👩",
    },
    {
      id: "3",
      student: "Sam Lee",
      subject: "Mobile Architecture",
      time: "5:30 PM",
      image: "🧑‍🦱",
    },
  ];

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
            <Text style={styles.greeting}>Welcome back</Text>
            <Text style={styles.userName}>David Kim</Text>
          </View>
          <TouchableOpacity style={styles.headerIcon} activeOpacity={0.7}>
            <Ionicons name="notifications-outline" size={20} color="#1E293B" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((s) => (
            <View key={s.id} style={styles.statCard}>
              <View
                style={[
                  styles.statIconWrap,
                  { backgroundColor: s.color + "1A" },
                ]}
              >
                <Ionicons name={s.icon} size={18} color={s.color} />
              </View>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <LinearGradient
          colors={["#4F46E5", "#7C3AED"]}
          style={styles.ctaCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.ctaTitle}>Add availability</Text>
            <Text style={styles.ctaSubtitle}>
              Open new slots for students to book
            </Text>
          </View>
          <TouchableOpacity style={styles.ctaButton} activeOpacity={0.85}>
            <Ionicons name="add" size={20} color="#4F46E5" />
          </TouchableOpacity>
        </LinearGradient>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Sessions</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View all</Text>
            </TouchableOpacity>
          </View>
          {upcomingSessions.map((s) => (
            <View key={s.id} style={styles.sessionCard}>
              <View style={styles.sessionAvatar}>
                <Text style={styles.sessionEmoji}>{s.image}</Text>
              </View>
              <View style={styles.sessionInfo}>
                <Text style={styles.sessionStudent}>{s.student}</Text>
                <Text style={styles.sessionSubject}>{s.subject}</Text>
              </View>
              <View style={styles.sessionTimeWrap}>
                <Text style={styles.sessionTime}>{s.time}</Text>
                <TouchableOpacity
                  style={styles.sessionJoinBtn}
                  activeOpacity={0.85}
                >
                  <Ionicons name="videocam" size={13} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F8FAFC" },
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 32 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  greeting: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "500",
    marginBottom: 4,
  },
  userName: { fontSize: 22, fontWeight: "700", color: "#0F172A" },
  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEF2F6",
    position: "relative",
  },
  notificationDot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 7,
    height: 7,
    backgroundColor: "#EF4444",
    borderRadius: 4,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  statLabel: { fontSize: 11, color: "#94A3B8", fontWeight: "500" },
  ctaCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 20,
    marginBottom: 28,
  },
  ctaTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  ctaSubtitle: { fontSize: 12, color: "rgba(255,255,255,0.85)" },
  ctaButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  section: { marginBottom: 10 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 17, fontWeight: "700", color: "#0F172A" },
  seeAllText: { color: "#4F46E5", fontSize: 13, fontWeight: "600" },
  sessionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  sessionAvatar: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  sessionEmoji: { fontSize: 20 },
  sessionInfo: { flex: 1 },
  sessionStudent: { fontSize: 14, fontWeight: "700", color: "#0F172A" },
  sessionSubject: { fontSize: 12, color: "#64748B", marginTop: 1 },
  sessionTimeWrap: { alignItems: "flex-end", gap: 6 },
  sessionTime: { fontSize: 12, fontWeight: "600", color: "#64748B" },
  sessionJoinBtn: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default TutorHomeScreen;
