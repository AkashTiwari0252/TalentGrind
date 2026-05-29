import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Platform
} from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { AnimatedProgressBar, DifficultyBadge, AchievementPopup } from './ui/GamificationUI';

const { width } = Dimensions.get('window');

const HomeScreen = ({ onNavigate }) => {
  const { theme, toggleTheme } = useAppTheme();
  const styles = createStyles(theme);
  
  const [showPopup, setShowPopup] = useState(false);

  const mockUser = {
    name: 'Alex Developer',
    level: 12,
    xp: 4200,
    nextXp: 5000,
    streak: 14,
  };

  const handleTestPopup = () => {
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={theme.isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />
      
      <AchievementPopup 
        visible={showPopup} 
        title="Fast Learner" 
        icon="⚡" 
      />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.greetingText}>Good morning,</Text>
          <Text style={styles.nameText}>{mockUser.name.split(' ')[0]}</Text>
        </View>
        
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
            <Text style={styles.iconText}>{theme.isDark ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.avatarContainer} onPress={() => onNavigate('profile')}>
            <Image
              source={{ uri: 'https://api.dicebear.com/7.x/avataaars/png?seed=Alex' }}
              style={styles.avatar}
            />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Animated XP Progress */}
        <View style={styles.xpProgressContainer}>
          <View style={styles.xpProgressHeader}>
            <Text style={styles.levelText}>Level {mockUser.level}</Text>
            <Text style={styles.xpText}>{mockUser.xp} / {mockUser.nextXp} XP</Text>
          </View>
          <AnimatedProgressBar progress={mockUser.xp} total={mockUser.nextXp} height={10} />
        </View>

        {/* Daily Missions */}
        <Text style={styles.sectionTitle}>Today's Missions</Text>
        <View style={styles.card}>
          {[
            { id: 1, title: 'Complete 2 Challenges', reward: 50, done: true },
            { id: 2, title: 'Earn 100 XP', reward: 100, done: false },
            { id: 3, title: 'Maintain Streak', reward: 50, done: true },
          ].map((mission, idx) => (
            <View key={mission.id} style={[styles.missionRow, idx === 2 && { borderBottomWidth: 0, paddingBottom: 0, marginBottom: 0 }]}>
              <View style={styles.missionLeft}>
                <View style={[styles.checkbox, mission.done && styles.checkboxDone]}>
                  {mission.done && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={[styles.missionTitle, mission.done && styles.missionTitleDone]}>
                  {mission.title}
                </Text>
              </View>
              <Text style={styles.missionReward}>+{mission.reward} XP</Text>
            </View>
          ))}
          <TouchableOpacity style={styles.collectButton} onPress={handleTestPopup}>
            <Text style={styles.collectButtonText}>Claim Reward (+250 XP)</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Row: Level/XP & Streak */}
        <View style={styles.statsRow}>
          {/* Continue Learning Mini */}
          <TouchableOpacity style={[styles.card, styles.statsCard, { flex: 2, marginRight: 12, borderColor: theme.accent }]} activeOpacity={0.8}>
            <Text style={styles.cardTitle}>Data Structures</Text>
            <Text style={styles.activeCardSubtitle}>Binary Search Trees</Text>
            <View style={{ marginTop: 12 }}>
               <AnimatedProgressBar progress={65} total={100} height={6} />
            </View>
          </TouchableOpacity>

          {/* Daily Streak Card */}
          <View style={[styles.card, styles.statsCard, { flex: 1, alignItems: 'center' }]}>
            <Text style={styles.streakIcon}>🔥</Text>
            <Text style={styles.streakCount}>{mockUser.streak}</Text>
            <Text style={styles.streakLabel}>Days</Text>
          </View>
        </View>

        {/* Featured Challenges */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Challenges</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
          {[
            { title: 'Two Sum', difficulty: 'Easy', points: 10, time: '15m' },
            { title: 'Reverse Linked List', difficulty: 'Medium', points: 50, time: '25m' },
            { title: 'Merge K Sorted Lists', difficulty: 'Hard', points: 100, time: '45m' },
            { title: 'Alien Dictionary', difficulty: 'Elite', points: 250, time: '60m' },
          ].map((challenge, idx) => (
            <TouchableOpacity key={idx} style={[styles.card, styles.challengeCard]} activeOpacity={0.8}>
              <View style={styles.challengeHeader}>
                <DifficultyBadge difficulty={challenge.difficulty} />
                <View style={styles.xpBadge}>
                  <Text style={styles.xpBadgeText}>+{challenge.points} XP</Text>
                </View>
              </View>
              <Text style={styles.challengeTitle}>{challenge.title}</Text>
              <View style={styles.challengeFooter}>
                <Text style={styles.timeText}>⏱ {challenge.time}</Text>
                <TouchableOpacity style={styles.solveButton}>
                  <Text style={styles.solveButtonText}>Solve</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Mock Bottom Navigation */}
      <View style={styles.bottomNav}>
        {[
          { icon: '🏠', label: 'Home', id: 'home' },
          { icon: '📚', label: 'Learn', id: 'learn' },
          { icon: '⚔️', label: 'Compete', id: 'compete' },
          { icon: '👤', label: 'Profile', id: 'profile' },
        ].map((item, idx) => {
          const isActive = item.id === 'home';
          return (
            <TouchableOpacity key={idx} style={styles.navItem} onPress={() => onNavigate(item.id)}>
              <Text style={[styles.navIcon, isActive && { opacity: 1, transform: [{scale: 1.1}] }]}>
                {item.icon}
              </Text>
              <Text style={[styles.navLabel, isActive && { color: theme.accent }]}>
                {item.label}
              </Text>
              {isActive && <View style={styles.activeDot} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  greetingText: {
    fontSize: 14,
    color: theme.textSecondary,
    marginBottom: 4,
  },
  nameText: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.textPrimary,
    letterSpacing: -0.5,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 18,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.surfaceSecondary,
    borderWidth: 1,
    borderColor: theme.border,
  },
  notificationDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.danger,
    borderWidth: 2,
    borderColor: theme.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  xpProgressContainer: {
    marginBottom: 24,
  },
  xpProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  levelText: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.textPrimary,
  },
  xpText: {
    fontSize: 14,
    color: theme.accent,
    fontWeight: '600',
  },
  card: {
    backgroundColor: theme.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 20,
    marginBottom: 24,
  },
  missionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.surfaceSecondary,
  },
  missionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: theme.border,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxDone: {
    backgroundColor: theme.accent,
    borderColor: theme.accent,
  },
  checkmark: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '900',
  },
  missionTitle: {
    fontSize: 15,
    color: theme.textPrimary,
    fontWeight: '500',
  },
  missionTitleDone: {
    color: theme.textSecondary,
    textDecorationLine: 'line-through',
  },
  missionReward: {
    fontSize: 13,
    color: theme.accent,
    fontWeight: '700',
  },
  collectButton: {
    backgroundColor: theme.accentSubtle,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  collectButtonText: {
    color: theme.accent,
    fontWeight: '700',
    fontSize: 14,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statsCard: {
    padding: 16,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.textPrimary,
    marginBottom: 4,
  },
  activeCardSubtitle: {
    fontSize: 13,
    color: theme.textSecondary,
  },
  streakIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  streakCount: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.textPrimary,
  },
  streakLabel: {
    fontSize: 12,
    color: theme.textSecondary,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: theme.accent,
    fontWeight: '600',
    marginBottom: 16,
  },
  horizontalScroll: {
    paddingRight: 24,
    paddingBottom: 8,
  },
  challengeCard: {
    width: width * 0.7,
    marginRight: 16,
    padding: 16,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  xpBadge: {
    backgroundColor: theme.surfaceSecondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  xpBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.accent,
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.textPrimary,
    marginBottom: 16,
  },
  challengeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 13,
    color: theme.textSecondary,
  },
  solveButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: theme.surfaceSecondary,
    borderRadius: 8,
  },
  solveButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.textPrimary,
  },
  bottomPadding: {
    height: 100, // Make room for bottom nav
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: theme.surface,
    borderTopWidth: 1,
    borderTopColor: theme.border,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 20 : 0,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 4,
    opacity: 0.5,
  },
  navLabel: {
    fontSize: 11,
    color: theme.textSecondary,
    fontWeight: '500',
  },
  activeDot: {
    position: 'absolute',
    bottom: -8,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.accent,
  }
});

export default HomeScreen;
