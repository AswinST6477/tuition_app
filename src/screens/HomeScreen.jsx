import React from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

const HomeScreen = () => {
  const navigation = useNavigation();

  const categories = [
    { id: "1", name: "Design", icon: "color-palette", color: "#6366F1" },
    { id: "2", name: "Development", icon: "code-slash", color: "#0EA5E9" },
    { id: "3", name: "Marketing", icon: "megaphone", color: "#F59E0B" },
    { id: "4", name: "Business", icon: "briefcase", color: "#10B981" },
  ];

  const topRatedTutors = [
    {
      id: "1",
      name: "Sarah Johnson",
      subject: "UI/UX Design",
      rating: 4.9,
      reviews: 245,
      students: 1250,
      price: 45,
      image: "👩‍🎨",
      isVerified: true,
      color: "#6366F1",
      bio: "Expert UI/UX designer with 8 years of experience in creating beautiful and intuitive digital experiences.",
      availability: ["Mon", "Wed", "Fri"],
      experience: "8 years",
      courses: [
        { id: "c1", title: "UI Design Fundamentals", lessons: 12, price: 35 },
        { id: "c2", title: "Advanced Prototyping", lessons: 8, price: 45 },
        { id: "c3", title: "UX Research Methods", lessons: 10, price: 40 },
      ],
    },
    {
      id: "2",
      name: "David Kim",
      subject: "React Native",
      rating: 4.8,
      reviews: 189,
      students: 980,
      price: 55,
      image: "👨‍💻",
      isVerified: true,
      color: "#0EA5E9",
      bio: "Full-stack developer specializing in React Native with 6 years of experience building production apps.",
      availability: ["Tue", "Thu", "Sat"],
      experience: "6 years",
      courses: [
        { id: "c4", title: "React Native Basics", lessons: 15, price: 40 },
        { id: "c5", title: "Advanced React Native", lessons: 10, price: 55 },
        { id: "c6", title: "Mobile App Architecture", lessons: 8, price: 50 },
      ],
    },
    {
      id: "3",
      name: "Emma Wilson",
      subject: "Digital Marketing",
      rating: 4.7,
      reviews: 156,
      students: 870,
      price: 40,
      image: "👩‍💼",
      isVerified: false,
      color: "#F59E0B",
      bio: "Digital marketing specialist with 5 years of experience in SEO, social media, and content strategy.",
      availability: ["Mon", "Tue", "Thu"],
      experience: "5 years",
      courses: [
        { id: "c7", title: "SEO Mastery", lessons: 10, price: 30 },
        { id: "c8", title: "Social Media Marketing", lessons: 8, price: 35 },
        { id: "c9", title: "Content Strategy", lessons: 6, price: 28 },
      ],
    },
    {
      id: "4",
      name: "Lisa Park",
      subject: "Data Science",
      rating: 4.9,
      reviews: 210,
      students: 1120,
      price: 60,
      image: "👩‍🔬",
      isVerified: true,
      color: "#10B981",
      bio: "Data scientist with a PhD in Statistics and 7 years of experience in machine learning and AI.",
      availability: ["Wed", "Thu", "Fri"],
      experience: "7 years",
      courses: [
        { id: "c10", title: "Python for Data Science", lessons: 14, price: 50 },
        { id: "c11", title: "Machine Learning Basics", lessons: 12, price: 55 },
        { id: "c12", title: "Data Visualization", lessons: 8, price: 45 },
      ],
    },
  ];

  const recommendedTutors = [
    {
      id: "5",
      name: "Michael Chen",
      subject: "Web Development",
      rating: 4.8,
      reviews: 134,
      experience: "5 years",
      price: 35,
      image: "👨‍🏫",
      isOnline: true,
      color: "#0EA5E9",
      bio: "Web developer with 5 years of experience in building responsive and modern web applications.",
      availability: ["Mon", "Wed", "Fri"],
      courses: [
        { id: "c13", title: "HTML & CSS Mastery", lessons: 10, price: 25 },
        { id: "c14", title: "JavaScript Fundamentals", lessons: 12, price: 30 },
        { id: "c15", title: "React.js Advanced", lessons: 8, price: 35 },
      ],
    },
    {
      id: "6",
      name: "Jessica Williams",
      subject: "English Literature",
      rating: 4.9,
      reviews: 167,
      experience: "8 years",
      price: 30,
      image: "👩‍🏫",
      isOnline: false,
      color: "#6366F1",
      bio: "English literature expert with 8 years of teaching experience at university level.",
      availability: ["Tue", "Thu"],
      courses: [
        { id: "c16", title: "Creative Writing", lessons: 10, price: 25 },
        { id: "c17", title: "Shakespeare Analysis", lessons: 8, price: 28 },
        { id: "c18", title: "Modern Poetry", lessons: 6, price: 22 },
      ],
    },
    {
      id: "7",
      name: "Robert Taylor",
      subject: "Physics",
      rating: 4.7,
      reviews: 98,
      experience: "6 years",
      price: 42,
      image: "👨‍🔬",
      isOnline: true,
      color: "#F59E0B",
      bio: "Physics teacher with 6 years of experience making complex concepts easy to understand.",
      availability: ["Mon", "Tue", "Wed"],
      courses: [
        { id: "c19", title: "Classical Mechanics", lessons: 12, price: 35 },
        { id: "c20", title: "Quantum Physics", lessons: 10, price: 40 },
        { id: "c21", title: "Thermodynamics", lessons: 8, price: 32 },
      ],
    },
  ];

  const handleTutorPress = (tutor) => {
    navigation.navigate("TutorDetails", { tutor });
  };

  const renderCategory = ({ item }) => (
    <TouchableOpacity style={styles.categoryCard} activeOpacity={0.8}>
      <View style={[styles.categoryIcon, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={22} color="#FFFFFF" />
      </View>
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderTopRatedTutor = ({ item }) => (
    <TouchableOpacity
      style={styles.topTutorCard}
      activeOpacity={0.9}
      onPress={() => handleTutorPress(item)}
    >
      <View style={[styles.topTutorHeader, { backgroundColor: item.color }]}>
        <Text style={styles.topTutorImage}>{item.image}</Text>
        {item.isVerified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={16} color="#10B981" />
          </View>
        )}
      </View>
      <View style={styles.topTutorBody}>
        <View style={styles.topTutorRatingRow}>
          <Ionicons name="star" size={13} color="#F59E0B" />
          <Text style={styles.topTutorRatingText}>{item.rating}</Text>
          <Text style={styles.topTutorReviewsText}>({item.reviews})</Text>
        </View>
        <Text style={styles.topTutorName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.topTutorSubject} numberOfLines={1}>
          {item.subject}
        </Text>
        <View style={styles.topTutorFooter}>
          <Text style={styles.topTutorPrice}>${item.price}/hr</Text>
          <View style={styles.topTutorBookBtn}>
            <Ionicons name="arrow-forward" size={14} color="#FFFFFF" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderRecommendedTutor = ({ item }) => (
    <TouchableOpacity
      style={styles.recommendedCard}
      activeOpacity={0.9}
      onPress={() => handleTutorPress(item)}
    >
      <View
        style={[
          styles.recommendedAvatar,
          { backgroundColor: item.color + "1A" },
        ]}
      >
        <Text style={styles.recommendedEmoji}>{item.image}</Text>
        {item.isOnline && <View style={styles.onlineDot} />}
      </View>
      <View style={styles.recommendedInfo}>
        <Text style={styles.recommendedName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.recommendedSubject} numberOfLines={1}>
          {item.subject}
        </Text>
        <View style={styles.recommendedMetaRow}>
          <Ionicons name="star" size={12} color="#F59E0B" />
          <Text style={styles.recommendedMetaText}>{item.rating}</Text>
          <Text style={styles.recommendedDot}>•</Text>
          <Text style={styles.recommendedMetaText}>{item.experience}</Text>
        </View>
      </View>
      <View style={styles.recommendedRight}>
        <Text style={styles.recommendedPrice}>${item.price}</Text>
        <Text style={styles.recommendedPriceUnit}>/hr</Text>
      </View>
    </TouchableOpacity>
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
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.userName}>Jerel Smith</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerIcon} activeOpacity={0.7}>
              <Ionicons name="search-outline" size={20} color="#1E293B" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon} activeOpacity={0.7}>
              <Ionicons
                name="notifications-outline"
                size={20}
                color="#1E293B"
              />
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color="#94A3B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search tutors, courses..."
            placeholderTextColor="#94A3B8"
          />
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.85}>
            <Ionicons name="options-outline" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        <View style={styles.section}>
          <LinearGradient
            colors={["#4F46E5", "#7C3AED"]}
            style={styles.featuredCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.featuredBadge}>
              <Text style={styles.featuredBadgeText}>SPECIAL OFFER</Text>
            </View>
            <Text style={styles.featuredTitle}>Find Your Perfect Tutor</Text>
            <Text style={styles.featuredSubtitle}>
              Get 20% off your first session
            </Text>
            <TouchableOpacity
              style={styles.featuredButton}
              activeOpacity={0.85}
            >
              <Text style={styles.featuredButtonText}>Explore Tutors</Text>
              <Ionicons name="arrow-forward" size={16} color="#4F46E5" />
            </TouchableOpacity>
          </LinearGradient>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Rated Tutors</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={topRatedTutors}
            renderItem={renderTopRatedTutor}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.topTutorsList}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended for You</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View all</Text>
            </TouchableOpacity>
          </View>
          {recommendedTutors.map((item) => (
            <View key={item.id}>{renderRecommendedTutor({ item })}</View>
          ))}
        </View>

        <LinearGradient colors={["#0F172A", "#1E293B"]} style={styles.footer}>
          <Ionicons name="school-outline" size={28} color="#FFFFFF" />
          <Text style={styles.footerTitle}>TUITION APP</Text>
          <Text style={styles.footerSubtitle}>Learn from the best tutors</Text>
          <View style={styles.footerBadge}>
            <Text style={styles.footerBadgeText}>Free Trial Session</Text>
          </View>
        </LinearGradient>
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
    paddingTop: 20,
    paddingBottom: 32,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  greeting: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "500",
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0F172A",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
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
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 54,
    marginBottom:10,
    borderWidth: 1,
    borderColor: "#EEF2F6",
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#0F172A",
  },
  filterButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
  },
  section: {
    marginBottom: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0F172A",
  },
  seeAllText: {
    color: "#4F46E5",
    fontSize: 13,
    fontWeight: "600",
  },
  categoriesList: {
    paddingRight: 20,
    gap: 12,
  },
  categoryCard: {
    width: 84,
    height: 92,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  categoryIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
  },
  featuredCard: {
    padding: 24,
    borderRadius: 22,
  },
  featuredBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 14,
  },
  featuredBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  featuredTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 6,
  },
  featuredSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 20,
  },
  featuredButton: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 14,
    gap: 8,
  },
  featuredButtonText: {
    color: "#4F46E5",
    fontWeight: "700",
    fontSize: 13,
  },
  topTutorsList: {
    paddingRight: 20,
  },
  topTutorCard: {
    width: 168,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginRight: 14,
    borderWidth: 1,
    borderColor: "#EEF2F6",
    overflow: "hidden",
  },
  topTutorHeader: {
    height: 90,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  topTutorImage: {
    fontSize: 38,
  },
  verifiedBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 2,
  },
  topTutorBody: {
    padding: 14,
  },
  topTutorRatingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    gap: 4,
  },
  topTutorRatingText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0F172A",
  },
  topTutorReviewsText: {
    fontSize: 11,
    color: "#94A3B8",
  },
  topTutorName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  topTutorSubject: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 12,
  },
  topTutorFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  topTutorPrice: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
  },
  topTutorBookBtn: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
  },
  recommendedCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EEF2F6",
  },
  recommendedAvatar: {
    width: 54,
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    position: "relative",
  },
  recommendedEmoji: {
    fontSize: 26,
  },
  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  recommendedInfo: {
    flex: 1,
  },
  recommendedName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  recommendedSubject: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 6,
  },
  recommendedMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  recommendedMetaText: {
    fontSize: 11,
    color: "#94A3B8",
    fontWeight: "500",
  },
  recommendedDot: {
    fontSize: 11,
    color: "#CBD5E1",
    marginHorizontal: 2,
  },
  recommendedRight: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  recommendedPrice: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
  },
  recommendedPriceUnit: {
    fontSize: 12,
    color: "#94A3B8",
    marginBottom: 2,
  },
  footer: {
    borderRadius: 22,
    padding: 28,
    alignItems: "center",
    marginTop: 4,
  },
  footerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 2,
    marginTop: 10,
  },
  footerSubtitle: {
    fontSize: 13,
    color: "#94A3B8",
    marginTop: 4,
  },
  footerBadge: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 14,
  },
  footerBadgeText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12,
  },
});

export default HomeScreen;
