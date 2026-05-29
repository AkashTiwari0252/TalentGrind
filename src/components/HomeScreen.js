import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  useColorScheme,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Platform
} from 'react-native';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const theme = {
    background: isDark ? '#0D0F14' : '#F8FAFC',
    surface: isDark ? '#13151C' : '#FFFFFF',
    surfaceSecondary: isDark ? '#1C1E26' : '#F1F5F9',
    border: isDark ? '#1E222D' : '#E2E8F0',
    textPrimary: isDark ? '#FFFFFF' : '#0F172A',
    textSecondary: isDark ? '#8A91A6' : '#64748B',
    accent: isDark ? '#45C4B0' : '#0D9488',
    accentSubtle: isDark ? 'rgba(69, 196, 176, 0.1)' : 'rgba(13, 148, 136, 0.1)',
    danger: isDark ? '#F87171' : '#EF4444',
    warning: isDark ? '#FBBF24' : '#F59E0B',
  };

  const styles = createStyles(theme);

  const mockUser = {
    name: 'Alex Developer',
    level: 12,
    xp: 2450,
    nextXp: 3000,
    streak: 7,
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greetingText}>Good morning,</Text>
          <Text style={styles.nameText}>{mockUser.name.split(' ')[0]}</Text>
        </View>
        <TouchableOpacity style={styles.avatarContainer}>
          <Image
            source={{ uri: 'https://api.dicebear.com/7.x/avataaars/png?seed=Alex' }}
            style={styles.avatar}
          />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Row: Level/XP & Streak */}
        <View style={styles.statsRow}>
          {/* Level Progress Card */}
          <View style={[styles.card, styles.statsCard, { flex: 2, marginRight: 12 }]}>
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardTitle}>Level {mockUser.level}</Text>
              <Text style={styles.xpText}>{mockUser.xp} / {mockUser.nextXp} XP</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${(mockUser.xp / mockUser.nextXp) * 100}%` }]} />
            </View>
          </View>

          {/* Daily Streak Card */}
          <View style={[styles.card, styles.statsCard, { flex: 1, alignItems: 'center' }]}>
            <Text style={styles.streakIcon}>🔥</Text>
            <Text style={styles.streakCount}>{mockUser.streak}</Text>
            <Text style={styles.streakLabel}>Days</Text>
          </View>
        </View>

        {/* Continue Learning */}
        <Text style={styles.sectionTitle}>Continue Learning</Text>
        <TouchableOpacity style={[styles.card, styles.activeCard]} activeOpacity={0.8}>
          <View style={styles.activeCardContent}>
            <View style={styles.iconContainer}>
              <Text style={styles.iconText}>🌳</Text>
            </View>
            <View style={styles.activeCardInfo}>
              <Text style={styles.activeCardSubtitle}>Data Structures</Text>
              <Text style={styles.activeCardTitle}>Binary Search Trees</Text>
              <Text style={styles.progressText}>65% Completed</Text>
            </View>
            <TouchableOpacity style={styles.playButton}>
              <View style={styles.playIcon} />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>

        {/* Career Tracks */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Career Tracks</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
          {[
            { title: 'Frontend Eng', progress: 80, icon: '⚛️', color: theme.accent },
            { title: 'Backend Eng', progress: 30, icon: '⚙️', color: theme.warning },
          ].map((track, idx) => (
            <TouchableOpacity key={idx} style={[styles.card, styles.trackCard]} activeOpacity={0.8}>
              <View style={[styles.trackIconBg, { backgroundColor: track.color + '20' }]}>
                <Text style={styles.trackIcon}>{track.icon}</Text>
              </View>
              <Text style={styles.trackTitle}>{track.title}</Text>
              <View style={styles.trackProgressContainer}>
                <View style={styles.trackProgressBarBg}>
                  <View style={[styles.trackProgressBarFill, { width: `${track.progress}%`, backgroundColor: track.color }]} />
                </View>
                <Text style={styles.trackProgressText}>{track.progress}%</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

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
            { title: 'Reverse Linked List', difficulty: 'Medium', points: 30, time: '25m' },
          ].map((challenge, idx) => (
            <TouchableOpacity key={idx} style={[styles.card, styles.challengeCard]} activeOpacity={0.8}>
              <View style={styles.challengeHeader}>
                <View style={[styles.difficultyBadge, { backgroundColor: challenge.difficulty === 'Easy' ? theme.accentSubtle : theme.warning + '20' }]}>
                  <Text style={[styles.difficultyText, { color: challenge.difficulty === 'Easy' ? theme.accent : theme.warning }]}>
                    {challenge.difficulty}
                  </Text>
                </View>
                <Text style={styles.pointsText}>+{challenge.points} XP</Text>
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

        {/* Two Column Section: Leaderboard & Achievements */}
        <View style={styles.twoColumnGrid}>
          {/* Leaderboard Preview */}
          <TouchableOpacity style={[styles.card, styles.gridCard]} activeOpacity={0.8}>
            <View style={styles.gridCardIconContainer}>
              <Text style={styles.gridCardIcon}>🏆</Text>
            </View>
            <Text style={styles.gridCardTitle}>Global Rank</Text>
            <Text style={styles.gridCardValue}>#42</Text>
            <Text style={styles.gridCardSubtext}>Top 1% this week</Text>
          </TouchableOpacity>

          {/* Achievement Section */}
          <TouchableOpacity style={[styles.card, styles.gridCard]} activeOpacity={0.8}>
             <View style={styles.gridCardIconContainer}>
              <Text style={styles.gridCardIcon}>🏅</Text>
            </View>
            <Text style={styles.gridCardTitle}>Achievements</Text>
            <Text style={styles.gridCardValue}>14/50</Text>
            <Text style={styles.gridCardSubtext}>Latest: Fast Learner</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Mock Bottom Navigation */}
      <View style={styles.bottomNav}>
        {[
          { icon: '🏠', label: 'Home', active: true },
          { icon: '📚', label: 'Learn', active: false },
          { icon: '⚔️', label: 'Compete', active: false },
          { icon: '👤', label: 'Profile', active: false },
        ].map((item, idx) => (
          <TouchableOpacity key={idx} style={styles.navItem}>
            <Text style={[styles.navIcon, item.active && { opacity: 1, transform: [{scale: 1.1}] }]}>
              {item.icon}
            </Text>
            <Text style={[styles.navLabel, item.active && { color: theme.accent }]}>
              {item.label}
            </Text>
            {item.active && <View style={styles.activeDot} />}
          </TouchableOpacity>
        ))}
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
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.surfaceSecondary,
    borderWidth: 1,
    borderColor: theme.border,
  },
  notificationDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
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
  card: {
    backgroundColor: theme.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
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
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.textPrimary,
  },
  xpText: {
    fontSize: 13,
    color: theme.textSecondary,
    fontWeight: '500',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: theme.surfaceSecondary,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: theme.accent,
    borderRadius: 4,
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
  activeCard: {
    borderColor: theme.accent,
    backgroundColor: theme.surface,
    borderWidth: 1,
    padding: 16,
  },
  activeCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.accentSubtle,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconText: {
    fontSize: 24,
  },
  activeCardInfo: {
    flex: 1,
  },
  activeCardSubtitle: {
    fontSize: 12,
    color: theme.textSecondary,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontWeight: '600',
  },
  activeCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 6,
  },
  progressText: {
    fontSize: 13,
    color: theme.accent,
    fontWeight: '500',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  playIcon: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 12,
    borderRightWidth: 0,
    borderBottomWidth: 8,
    borderTopWidth: 8,
    borderLeftColor: '#FFF',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
    marginLeft: 4,
  },
  horizontalScroll: {
    paddingRight: 24,
    paddingBottom: 8,
  },
  trackCard: {
    width: width * 0.45,
    marginRight: 16,
    padding: 16,
  },
  trackIconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  trackIcon: {
    fontSize: 20,
  },
  trackTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.textPrimary,
    marginBottom: 12,
  },
  trackProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackProgressBarBg: {
    flex: 1,
    height: 6,
    backgroundColor: theme.surfaceSecondary,
    borderRadius: 3,
    marginRight: 8,
    overflow: 'hidden',
  },
  trackProgressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  trackProgressText: {
    fontSize: 12,
    color: theme.textSecondary,
    fontWeight: '500',
  },
  challengeCard: {
    width: width * 0.65,
    marginRight: 16,
    padding: 16,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  pointsText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.textSecondary,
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
  twoColumnGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  gridCard: {
    flex: 1,
    marginHorizontal: 6,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridCardIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  gridCardIcon: {
    fontSize: 24,
  },
  gridCardTitle: {
    fontSize: 13,
    color: theme.textSecondary,
    marginBottom: 4,
  },
  gridCardValue: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 4,
  },
  gridCardSubtext: {
    fontSize: 11,
    color: theme.accent,
    fontWeight: '500',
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 8,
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
