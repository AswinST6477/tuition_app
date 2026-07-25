import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useAuth } from "../context/AuthContext";

const { height } = Dimensions.get("window");

const SignInScreen = ({ navigation }) => {
  const [selectedRole, setSelectedRole] = useState("student");
  const [loading, setLoading] = useState(false);
  const { setRole } = useAuth();

  const handleGoogleSignIn = () => {
    setLoading(true);
    setRole(selectedRole);
    setTimeout(() => {
      setLoading(false);
      navigation.replace(
        selectedRole === "student" ? "StudentProfileSetup" : "TutorProfileSetup"
      );
    }, 900);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      <LinearGradient colors={["#0F172A", "#1E1B4B"]} style={styles.hero}>
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Ionicons name="school" size={22} color="#FFFFFF" />
          </View>
          <Text style={styles.logoText}>TUITION APP</Text>
        </View>
        <Text style={styles.heroTitle}>Learning, made{"\n"}personal</Text>
        <Text style={styles.heroSubtitle}>
          Connect with expert tutors or share your knowledge with students
          worldwide
        </Text>
      </LinearGradient>

      <View style={styles.sheet}>
        <Text style={styles.sheetLabel}>Continue as</Text>
        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[
              styles.roleCard,
              selectedRole === "student" && styles.roleCardActive,
            ]}
            activeOpacity={0.85}
            onPress={() => setSelectedRole("student")}
          >
            <Ionicons
              name="book-outline"
              size={22}
              color={selectedRole === "student" ? "#FFFFFF" : "#4F46E5"}
            />
            <Text
              style={[
                styles.roleCardText,
                selectedRole === "student" && styles.roleCardTextActive,
              ]}
            >
              Student
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.roleCard,
              selectedRole === "tutor" && styles.roleCardActive,
            ]}
            activeOpacity={0.85}
            onPress={() => setSelectedRole("tutor")}
          >
            <Ionicons
              name="easel-outline"
              size={22}
              color={selectedRole === "tutor" ? "#FFFFFF" : "#4F46E5"}
            />
            <Text
              style={[
                styles.roleCardText,
                selectedRole === "tutor" && styles.roleCardTextActive,
              ]}
            >
              Tutor
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.googleButton}
          activeOpacity={0.85}
          onPress={handleGoogleSignIn}
          disabled={loading}
        >
          <View style={styles.googleIconWrap}>
            <Text style={styles.googleIconText}>G</Text>
          </View>
          <Text style={styles.googleButtonText}>
            {loading
              ? "Signing in..."
              : `Sign in as ${
                  selectedRole === "student" ? "Student" : "Tutor"
                }`}
          </Text>
        </TouchableOpacity>

        <Text style={styles.termsText}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0F172A" },
  hero: { height: height * 0.48, paddingHorizontal: 24, paddingTop: 60 },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 40,
  },
  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.12)",
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 1.5,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#FFFFFF",
    lineHeight: 40,
    marginBottom: 14,
  },
  heroSubtitle: {
    fontSize: 14,
    color: "#CBD5E1",
    lineHeight: 21,
    paddingRight: 20,
  },
  sheet: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -28,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  sheetLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
    marginBottom: 12,
  },
  roleRow: { flexDirection: "row", gap: 12, marginBottom: 24 },
  roleCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 20,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    gap: 8,
  },
  roleCardActive: { backgroundColor: "#4F46E5", borderColor: "#4F46E5" },
  roleCardText: { fontSize: 13, fontWeight: "700", color: "#4F46E5" },
  roleCardTextActive: { color: "#FFFFFF" },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0F172A",
    borderRadius: 16,
    height: 56,
    gap: 12,
    marginBottom: 16,
  },
  googleIconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  googleIconText: { color: "#0F172A", fontWeight: "700", fontSize: 13 },
  googleButtonText: { fontSize: 15, fontWeight: "600", color: "#FFFFFF" },
  termsText: {
    fontSize: 11,
    color: "#94A3B8",
    textAlign: "center",
    lineHeight: 16,
    marginTop: 4,
  },
});

export default SignInScreen;
