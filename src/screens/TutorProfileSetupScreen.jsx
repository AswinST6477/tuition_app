import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";

const SUBJECTS = ["Math", "Science", "English", "Design", "Coding", "Business"];

const TutorProfileSetupScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [experience, setExperience] = useState("");
  const [rate, setRate] = useState("");
  const [bio, setBio] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const { setProfileComplete } = useAuth();

  const toggleSubject = (s) => {
    setSelectedSubjects((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const handleContinue = () => {
    setProfileComplete(true);
    navigation.replace("Drawer");
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.progressRow}>
          <View style={styles.progressDotActive} />
          <View style={styles.progressLine} />
          <View style={styles.progressDot} />
        </View>
        <Text style={styles.title}>Set up your tutor profile</Text>
        <Text style={styles.subtitle}>
          Students will see this when they browse tutors
        </Text>

        <View style={styles.avatarWrap}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>🧑‍🏫</Text>
          </View>
          <TouchableOpacity style={styles.avatarEditBtn} activeOpacity={0.85}>
            <Ionicons name="camera" size={13} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Full name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor="#94A3B8"
          value={name}
          onChangeText={setName}
        />

        <View style={styles.row}>
          <View style={styles.rowItem}>
            <Text style={styles.label}>Experience</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 5 years"
              placeholderTextColor="#94A3B8"
              value={experience}
              onChangeText={setExperience}
            />
          </View>
          <View style={styles.rowItem}>
            <Text style={styles.label}>Hourly rate</Text>
            <TextInput
              style={styles.input}
              placeholder="$ per hour"
              placeholderTextColor="#94A3B8"
              value={rate}
              onChangeText={setRate}
              keyboardType="numeric"
            />
          </View>
        </View>

        <Text style={styles.label}>Subjects you teach</Text>
        <View style={styles.chipsRow}>
          {SUBJECTS.map((s) => {
            const active = selectedSubjects.includes(s);
            return (
              <TouchableOpacity
                key={s}
                style={[styles.chip, active && styles.chipActive]}
                activeOpacity={0.8}
                onPress={() => toggleSubject(s)}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {s}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.label}>Short bio</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Tell students about your teaching style..."
          placeholderTextColor="#94A3B8"
          value={bio}
          onChangeText={setBio}
          multiline
          numberOfLines={4}
        />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continueBtn}
          activeOpacity={0.85}
          onPress={handleContinue}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F8FAFC" },
  scrollContent: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 120 },
  progressRow: { flexDirection: "row", alignItems: "center", marginBottom: 28 },
  progressDotActive: {
    width: 24,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4F46E5",
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E2E8F0",
  },
  progressLine: {
    width: 16,
    height: 2,
    backgroundColor: "#E2E8F0",
    marginHorizontal: 6,
  },
  title: { fontSize: 22, fontWeight: "700", color: "#0F172A", marginBottom: 6 },
  subtitle: { fontSize: 13, color: "#64748B", marginBottom: 28 },
  avatarWrap: { alignSelf: "center", marginBottom: 28, position: "relative" },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 26,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarEmoji: { fontSize: 38 },
  avatarEditBtn: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#F8FAFC",
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
    marginTop: 4,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    height: 52,
    paddingHorizontal: 16,
    fontSize: 14,
    color: "#0F172A",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 20,
  },
  textArea: { height: 100, paddingTop: 14, textAlignVertical: "top" },
  row: { flexDirection: "row", gap: 12 },
  rowItem: { flex: 1 },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  chipActive: { backgroundColor: "#4F46E5", borderColor: "#4F46E5" },
  chipText: { fontSize: 13, fontWeight: "600", color: "#334155" },
  chipTextActive: { color: "#FFFFFF" },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 34,
    borderTopWidth: 1,
    borderTopColor: "#EEF2F6",
  },
  continueBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4F46E5",
    borderRadius: 16,
    height: 54,
    gap: 8,
  },
  continueBtnText: { fontSize: 15, fontWeight: "700", color: "#FFFFFF" },
});

export default TutorProfileSetupScreen;
