import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const UserScreen = () => {
  const student = {
    name: "Jerel Smith",
    email: "jerel.smith@email.com",
    image: "🧑‍🎓",
    level: "Intermediate Learner",
    classesCompleted: 24,
    hoursLearned: 38,
    tutorsBooked: 6,
    streak: 5,
  };

  const gridItems = [
    {
      id: "1",
      icon: "person-outline",
      label: "Edit Profile",
      color: "#4F46E5",
    },
    { id: "2", icon: "card-outline", label: "Payments", color: "#0EA5E9" },
    { id: "3", icon: "receipt-outline", label: "History", color: "#10B981" },
    { id: "4", icon: "heart-outline", label: "Saved Tutors", color: "#F59E0B" },
    {
      id: "5",
      icon: "notifications-outline",
      label: "Notifications",
      color: "#EC4899",
    },
    {
      id: "6",
      icon: "shield-checkmark-outline",
      label: "Privacy",
      color: "#8B5CF6",
    },
    {
      id: "7",
      icon: "help-circle-outline",
      label: "Help Center",
      color: "#14B8A6",
    },
    {
      id: "8",
      icon: "information-circle-outline",
      label: "About",
      color: "#64748B",
    },
  ];

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={["#4F46E5", "#7C3AED"]}
          style={styles.hero}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.heroTop}>
            <TouchableOpacity style={styles.heroIconBtn} activeOpacity={0.75}>
              <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.heroIconBtn} activeOpacity={0.75}>
              <Ionicons name="settings-outline" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <View style={styles.heroStreak}>
            <Ionicons name="flame" size={14} color="#FDE68A" />
            <Text style={styles.heroStreakText}>
              {student.streak} day streak
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.profileFloating}>
          <View style={styles.avatarWrap}>
            <Text style={styles.avatarEmoji}>{student.image}</Text>
            <View style={styles.avatarRing} />
          </View>
          <Text style={styles.studentName}>{student.name}</Text>
          <Text style={styles.studentEmail}>{student.email}</Text>
          <View style={styles.levelPill}>
            <Ionicons name="ribbon-outline" size={13} color="#4F46E5" />
            <Text style={styles.levelPillText}>{student.level}</Text>
          </View>
        </View>

        <View style={styles.pillStatsRow}>
          <View style={styles.pillStat}>
            <View style={[styles.pillStatIcon, { backgroundColor: "#EEF2FF" }]}>
              <Ionicons name="checkmark-done" size={16} color="#4F46E5" />
            </View>
            <Text style={styles.pillStatNumber}>
              {student.classesCompleted}
            </Text>
            <Text style={styles.pillStatLabel}>Classes</Text>
          </View>
          <View style={styles.pillStat}>
            <View style={[styles.pillStatIcon, { backgroundColor: "#ECFDF5" }]}>
              <Ionicons name="time-outline" size={16} color="#10B981" />
            </View>
            <Text style={styles.pillStatNumber}>{student.hoursLearned}</Text>
            <Text style={styles.pillStatLabel}>Hours</Text>
          </View>
          <View style={styles.pillStat}>
            <View style={[styles.pillStatIcon, { backgroundColor: "#FFF7ED" }]}>
              <Ionicons name="people-outline" size={16} color="#F59E0B" />
            </View>
            <Text style={styles.pillStatNumber}>{student.tutorsBooked}</Text>
            <Text style={styles.pillStatLabel}>Tutors</Text>
          </View>
        </View>

        <View style={styles.gridSection}>
          <Text style={styles.gridSectionTitle}>Manage</Text>
          <View style={styles.grid}>
            {gridItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.gridCard}
                activeOpacity={0.85}
              >
                <View
                  style={[
                    styles.gridIconWrap,
                    { backgroundColor: item.color + "1A" },
                  ]}
                >
                  <Ionicons name={item.icon} size={20} color={item.color} />
                </View>
                <Text style={styles.gridLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={18} color="#EF4444" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Version 1.0.0</Text>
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
    paddingBottom: 40,
  },
  hero: {
    paddingTop: 54,
    paddingHorizontal: 20,
    paddingBottom: 50,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  heroIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  heroStreak: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  heroStreakText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  profileFloating: {
    alignItems: "center",
    marginTop: -56,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  avatarWrap: {
    width: 104,
    height: 104,
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    position: "relative",
  },
  avatarEmoji: {
    fontSize: 46,
  },
  avatarRing: {
    position: "absolute",
    top: -4,
    left: -4,
    right: -4,
    bottom: -4,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: "#F8FAFC",
  },
  studentName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  studentEmail: {
    fontSize: 13,
    color: "#64748B",
    marginBottom: 12,
  },
  levelPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
  },
  levelPillText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4F46E5",
  },
  pillStatsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 28,
  },
  pillStat: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  pillStatIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  pillStatNumber: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  pillStatLabel: {
    fontSize: 11,
    color: "#94A3B8",
    fontWeight: "500",
  },
  gridSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  gridSectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#94A3B8",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 12,
    marginLeft: 2,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridCard: {
    width: (width - 40 - 12) / 2,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  gridIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  gridLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#0F172A",
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 15,
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: "#FEE2E2",
    gap: 8,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#EF4444",
  },
  versionText: {
    textAlign: "center",
    fontSize: 12,
    color: "#CBD5E1",
    marginTop: 16,
  },
});

export default UserScreen;
