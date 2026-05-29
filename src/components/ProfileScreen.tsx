import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
  SafeAreaView,
  Platform,
  StatusBar
} from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { AnimatedProgressBar } from './ui/GamificationUI';

const ProfileScreen = ({ onNavigate, onLogout }) => {
  const { theme, toggleTheme } = useAppTheme();
  const styles = createStyles(theme);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const mockProfile = {
    name: 'Alex Developer',
    username: '@alex.dev',
    level: 12,
    xp: 4200,
    rank: '#42',
    stats: {
      challenges: 148,
      streak: 14,
      totalXp: 4200,
      winRate: '82%',
    },
    achievements: [
      { id: 1, title: 'QA Master', icon: '🔍' },
      { id: 2, title: 'Fast Learner', icon: '⚡' },
      { id: 3, title: 'Bug Hunter', icon: '🐛' },
      { id: 4, title: 'Automation Ninja', icon: '🥷' },
      { id: 5, title: 'DevOps Warrior', icon: '⚔️' },
      { id: 6, title: 'Data Explorer', icon: '📊' },
    ],
    career: {
      track: 'QA Automation',
      progress: 72,
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={theme.isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
            <Text style={styles.iconText}>{theme.isDark ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Section */}
        <View style={styles.topSection}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{ uri: 'https://api.dicebear.com/7.x/avataaars/png?seed=Alex' }}
              style={styles.avatar}
            />
            <View style={styles.levelBadge}>
              <Text style={styles.levelBadgeText}>{mockProfile.level}</Text>
            </View>
          </View>
          
          <Text style={styles.nameText}>{mockProfile.name}</Text>
          <Text style={styles.usernameText}>{mockProfile.username}</Text>
          
          <View style={styles.badgesRow}>
            <View style={styles.smallBadge}>
              <Text style={styles.smallBadgeText}>{mockProfile.xp} XP</Text>
            </View>
            <View style={[styles.smallBadge, { backgroundColor: theme.accentSubtle }]}>
              <Text style={[styles.smallBadgeText, { color: theme.accent }]}>Global Rank {mockProfile.rank}</Text>
            </View>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {[
            { label: 'Challenges', value: mockProfile.stats.challenges, icon: '⚔️' },
            { label: 'Streak', value: `${mockProfile.stats.streak} Days`, icon: '🔥' },
            { label: 'XP Earned', value: mockProfile.stats.totalXp, icon: '✨' },
            { label: 'Win Rate', value: mockProfile.stats.winRate, icon: '📈' },
          ].map((stat, idx) => (
            <View key={idx} style={styles.statCard}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Career Progress */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Career Progress</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.careerRow}>
            <Text style={styles.careerTrackTitle}>{mockProfile.career.track}</Text>
            <Text style={styles.careerProgressText}>{mockProfile.career.progress}%</Text>
          </View>
          <AnimatedProgressBar progress={mockProfile.career.progress} total={100} />
        </View>

        {/* Achievements Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Achievements</Text>
        </View>
        <View style={styles.achievementsGrid}>
          {mockProfile.achievements.map((ach) => (
            <View key={ach.id} style={styles.achievementCard}>
              <View style={styles.achievementIconBg}>
                <Text style={styles.achievementIcon}>{ach.icon}</Text>
              </View>
              <Text style={styles.achievementTitle}>{ach.title}</Text>
            </View>
          ))}
        </View>

        {/* Settings Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Settings</Text>
        </View>
        <View style={styles.settingsGroup}>
          {['Edit Profile', 'Notifications', 'Privacy Settings', 'Support', 'About'].map((setting, idx) => (
            <TouchableOpacity key={idx} style={[
              styles.settingRow, 
              idx === 4 && { borderBottomWidth: 0 }
            ]}>
              <Text style={styles.settingText}>{setting}</Text>
              <Text style={styles.settingChevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Section */}
        <TouchableOpacity 
          style={styles.logoutButton} 
          activeOpacity={0.8}
          onPress={() => setLogoutModalVisible(true)}
        >
          <Text style={styles.logoutButtonText}>Log Out</Text>
        </TouchableOpacity>
        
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
          const isActive = item.id === 'profile';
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

      {/* Logout Confirmation Modal */}
      <Modal
        visible={logoutModalVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Log Out</Text>
            <Text style={styles.modalBody}>Are you sure you want to log out of your account?</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]} 
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton]} 
                onPress={() => {
                  setLogoutModalVisible(false);
                  onLogout();
                }}
              >
                <Text style={styles.confirmButtonText}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: theme.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  topSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: theme.surfaceSecondary,
    borderWidth: 2,
    borderColor: theme.border,
  },
  levelBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: theme.accent,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.background,
  },
  levelBadgeText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '800',
  },
  nameText: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 4,
  },
  usernameText: {
    fontSize: 15,
    color: theme.textSecondary,
    marginBottom: 12,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  smallBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: theme.surfaceSecondary,
  },
  smallBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.textPrimary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: theme.surface,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.border,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: theme.textSecondary,
    fontWeight: '500',
  },
  sectionHeader: {
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.textPrimary,
  },
  card: {
    backgroundColor: theme.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 20,
    marginBottom: 32,
  },
  careerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  careerTrackTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.textPrimary,
  },
  careerProgressText: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.accent,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },
  achievementCard: {
    width: '31%',
    backgroundColor: theme.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 16,
    alignItems: 'center',
  },
  achievementIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  achievementIcon: {
    fontSize: 24,
  },
  achievementTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.textPrimary,
    textAlign: 'center',
    height: 30, // For consistent wrapping
  },
  settingsGroup: {
    backgroundColor: theme.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
    marginBottom: 32,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  settingText: {
    fontSize: 15,
    fontWeight: '500',
    color: theme.textPrimary,
  },
  settingChevron: {
    fontSize: 20,
    color: theme.textSecondary,
  },
  logoutButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.danger,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  logoutButtonText: {
    color: theme.danger,
    fontSize: 16,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 100,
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
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: theme.surface,
    borderRadius: 24,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: theme.border,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 12,
  },
  modalBody: {
    fontSize: 15,
    color: theme.textSecondary,
    lineHeight: 22,
    marginBottom: 24,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  modalButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  cancelButton: {
    backgroundColor: theme.surfaceSecondary,
  },
  cancelButtonText: {
    color: theme.textPrimary,
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: theme.danger,
  },
  confirmButtonText: {
    color: '#FFF',
    fontWeight: '600',
  }
});

export default ProfileScreen;
