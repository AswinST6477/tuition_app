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

const TutorDetailsScreen = ({ route, navigation }) => {
  const { tutor } = route.params;
  const [selectedTab, setSelectedTab] = useState("about");

  const renderCourseItem = ({ item }) => (
    <TouchableOpacity style={styles.courseItem} activeOpacity={0.85}>
      <View style={styles.courseItemLeft}>
        <View style={styles.courseIcon}>
          <Ionicons name="book-outline" size={18} color="#4F46E5" />
        </View>
        <View>
          <Text style={styles.courseTitle}>{item.title}</Text>
          <Text style={styles.courseLessons}>{item.lessons} lessons</Text>
        </View>
      </View>
      <Text style={styles.coursePrice}>${item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color="#0F172A" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton} activeOpacity={0.7}>
            <Ionicons name="share-outline" size={20} color="#0F172A" />
          </TouchableOpacity>
        </View>

        <View style={styles.profileSection}>
          <View
            style={[
              styles.profileImageContainer,
              { backgroundColor: tutor.color + "1A" },
            ]}
          >
            <Text style={styles.profileImage}>{tutor.image}</Text>
            {tutor.isVerified && (
              <View style={styles.profileVerifiedBadge}>
                <Ionicons name="checkmark-circle" size={22} color="#10B981" />
              </View>
            )}
          </View>
          <Text style={styles.tutorName}>{tutor.name}</Text>
          <Text style={styles.tutorSubject}>{tutor.subject}</Text>

          <View style={styles.ratingContainer}>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={15} color="#F59E0B" />
              <Text style={styles.ratingText}>{tutor.rating}</Text>
              <Text style={styles.reviewText}>({tutor.reviews})</Text>
            </View>
            <View style={styles.studentsBox}>
              <Ionicons name="people-outline" size={14} color="#64748B" />
              <Text style={styles.studentsText}>{tutor.students} students</Text>
            </View>
          </View>
        </View>

        <View style={styles.tabsContainer}>
          {["about", "courses", "reviews"].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, selectedTab === tab && styles.activeTab]}
              onPress={() => setSelectedTab(tab)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedTab === tab && styles.activeTabText,
                ]}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedTab === "about" && (
          <View style={styles.tabContent}>
            <Text style={styles.blockTitle}>About Me</Text>
            <Text style={styles.aboutText}>{tutor.bio}</Text>

            <View style={styles.infoCard}>
              <View style={styles.infoItem}>
                <View style={styles.infoIconWrap}>
                  <Ionicons
                    name="briefcase-outline"
                    size={18}
                    color="#4F46E5"
                  />
                </View>
                <View style={styles.infoTextWrap}>
                  <Text style={styles.infoLabel}>Experience</Text>
                  <Text style={styles.infoValue}>{tutor.experience}</Text>
                </View>
              </View>
              <View style={styles.infoDivider} />
              <View style={styles.infoItem}>
                <View style={styles.infoIconWrap}>
                  <Ionicons name="calendar-outline" size={18} color="#4F46E5" />
                </View>
                <View style={styles.infoTextWrap}>
                  <Text style={styles.infoLabel}>Available</Text>
                  <Text style={styles.infoValue}>
                    {tutor.availability.join(", ")}
                  </Text>
                </View>
              </View>
            </View>

            <Text style={styles.blockTitle}>Specialties</Text>
            <View style={styles.skillsContainer}>
              <View style={styles.skillTag}>
                <Text style={styles.skillTagText}>{tutor.subject}</Text>
              </View>
              <View style={styles.skillTag}>
                <Text style={styles.skillTagText}>Online Teaching</Text>
              </View>
              <View style={styles.skillTag}>
                <Text style={styles.skillTagText}>Expert Level</Text>
              </View>
            </View>
          </View>
        )}

        {selectedTab === "courses" && (
          <View style={styles.tabContent}>
            <Text style={styles.blockTitle}>Available Courses</Text>
            <FlatList
              data={tutor.courses}
              renderItem={renderCourseItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>
        )}

        {selectedTab === "reviews" && (
          <View style={styles.tabContent}>
            <View style={styles.reviewSummary}>
              <Text style={styles.reviewSummaryRating}>{tutor.rating}</Text>
              <View style={styles.reviewSummaryStars}>
                <Ionicons name="star" size={18} color="#F59E0B" />
                <Ionicons name="star" size={18} color="#F59E0B" />
                <Ionicons name="star" size={18} color="#F59E0B" />
                <Ionicons name="star" size={18} color="#F59E0B" />
                <Ionicons name="star-half" size={18} color="#F59E0B" />
              </View>
              <Text style={styles.reviewSummaryText}>
                Based on {tutor.reviews} reviews
              </Text>
            </View>

            <View style={styles.reviewItem}>
              <View style={styles.reviewHeader}>
                <Text style={styles.reviewerName}>John Doe</Text>
                <View style={styles.reviewStars}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Ionicons key={n} name="star" size={13} color="#F59E0B" />
                  ))}
                </View>
              </View>
              <Text style={styles.reviewBody}>
                Excellent tutor. Very knowledgeable and patient, and made
                complex concepts easy to understand.
              </Text>
              <Text style={styles.reviewDate}>2 weeks ago</Text>
            </View>

            <View style={styles.reviewItem}>
              <View style={styles.reviewHeader}>
                <Text style={styles.reviewerName}>Jane Smith</Text>
                <View style={styles.reviewStars}>
                  {[1, 2, 3, 4].map((n) => (
                    <Ionicons key={n} name="star" size={13} color="#F59E0B" />
                  ))}
                  <Ionicons name="star-outline" size={13} color="#F59E0B" />
                </View>
              </View>
              <Text style={styles.reviewBody}>
                Great tutor. Helped me improve my skills significantly and I
                would definitely recommend.
              </Text>
              <Text style={styles.reviewDate}>1 month ago</Text>
            </View>
          </View>
        )}

        <View style={{ height: 110 }} />
      </ScrollView>

      <LinearGradient
        colors={["#0F172A", "#1E293B"]}
        style={styles.footer}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View>
          <Text style={styles.footerPriceLabel}>Session Price</Text>
          <Text style={styles.footerPrice}>${tutor.price}/hr</Text>
        </View>
        <TouchableOpacity style={styles.bookButton} activeOpacity={0.85}>
          <Text style={styles.bookButtonText}>Book a Session</Text>
          <Ionicons name="arrow-forward" size={18} color="#4F46E5" />
        </TouchableOpacity>
      </LinearGradient>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 56,
    marginBottom: 8,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  profileSection: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  profileImageContainer: {
    width: 110,
    height: 110,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 14,
  },
  profileImage: {
    fontSize: 46,
  },
  profileVerifiedBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 2,
  },
  tutorName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  tutorSubject: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 14,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EEF2F6",
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F172A",
  },
  reviewText: {
    fontSize: 12,
    color: "#94A3B8",
  },
  studentsBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  studentsText: {
    fontSize: 13,
    color: "#64748B",
  },
  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 24,
    gap: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 11,
    alignItems: "center",
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  activeTab: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
  },
  activeTabText: {
    color: "#FFFFFF",
  },
  tabContent: {
    paddingHorizontal: 20,
  },
  blockTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 21,
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  infoItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  infoIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
  },
  infoTextWrap: {
    flexShrink: 1,
  },
  infoDivider: {
    width: 1,
    backgroundColor: "#EEF2F6",
    marginHorizontal: 12,
  },
  infoLabel: {
    fontSize: 11,
    color: "#94A3B8",
  },
  infoValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#0F172A",
    marginTop: 2,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  skillTag: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  skillTagText: {
    color: "#4F46E5",
    fontSize: 12,
    fontWeight: "600",
  },
  courseItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  courseItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  courseIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
  },
  courseTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#0F172A",
  },
  courseLessons: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 2,
  },
  coursePrice: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
  },
  reviewSummary: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  reviewSummaryRating: {
    fontSize: 34,
    fontWeight: "700",
    color: "#0F172A",
  },
  reviewSummaryStars: {
    flexDirection: "row",
    marginVertical: 8,
    gap: 3,
  },
  reviewSummaryText: {
    fontSize: 13,
    color: "#64748B",
  },
  reviewItem: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  reviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  reviewerName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F172A",
  },
  reviewStars: {
    flexDirection: "row",
    gap: 2,
  },
  reviewBody: {
    fontSize: 13,
    color: "#64748B",
    lineHeight: 19,
    marginBottom: 6,
  },
  reviewDate: {
    fontSize: 11,
    color: "#94A3B8",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 32,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  footerPriceLabel: {
    fontSize: 12,
    color: "#94A3B8",
  },
  footerPrice: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 2,
  },
  bookButton: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderRadius: 16,
    gap: 8,
  },
  bookButtonText: {
    color: "#4F46E5",
    fontWeight: "700",
    fontSize: 13,
  },
});

export default TutorDetailsScreen;
