import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  StatusBar
} from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { AnimatedProgressBar, DifficultyBadge } from './ui/GamificationUI';

const CompeteScreen = ({ onNavigate }) => {
  const { theme, toggleTheme } = useAppTheme();
  const styles = createStyles(theme);
  const [expandedTrack, setExpandedTrack] = useState(null);

  const toggleTrack = (trackId) => {
    setExpandedTrack(expandedTrack === trackId ? null : trackId);
  };

  const tracks = [
    {
      id: 'qa_testing',
      title: 'QA Testing',
      icon: '🔍',
      progress: 45,
      challenges: 24,
      level: 4,
      xp: 1200,
      modes: [
        { title: 'Bug Finder Arena', desc: 'Find UI bugs in screenshots', reward: 50, diff: 'Medium', time: '5m' },
        { title: 'Edge Case Master', desc: 'Write edge cases for a feature', reward: 75, diff: 'Hard', time: '10m' },
        { title: 'Test Case Builder', desc: 'Create AI evaluated test cases', reward: 100, diff: 'Elite', time: '15m' }
      ]
    },
    {
      id: 'qa_automation',
      title: 'QA Automation',
      icon: '⚙️',
      progress: 62,
      challenges: 48,
      level: 8,
      xp: 3400,
      modes: [
        { title: 'Locator Challenge', desc: 'Find correct XPath/CSS/ID', reward: 25, diff: 'Easy', time: '3m' },
        { title: 'Selenium Fixer', desc: 'Fix broken Selenium code', reward: 75, diff: 'Hard', time: '8m' },
        { title: 'Automation Quiz Blitz', desc: 'Rapid-fire framework questions', reward: 50, diff: 'Medium', time: '5m' }
      ]
    },
    {
      id: 'devops',
      title: 'DevOps',
      icon: '♾️',
      progress: 15,
      challenges: 5,
      level: 2,
      xp: 400,
      modes: [
        { title: 'Terminal Escape', desc: 'Interactive Linux command game', reward: 100, diff: 'Hard', time: '10m' },
        { title: 'Docker Rescue', desc: 'Fix broken container scenarios', reward: 75, diff: 'Medium', time: '8m' },
        { title: 'CI/CD Builder', desc: 'Drag-and-drop pipeline creation', reward: 150, diff: 'Elite', time: '15m' },
        { title: 'Incident Commander', desc: 'Production outage simulation', reward: 250, diff: 'Elite', time: '20m' }
      ]
    },
    {
      id: 'data_science',
      title: 'Data Science',
      icon: '📊',
      progress: 8,
      challenges: 2,
      level: 1,
      xp: 150,
      modes: [
        { title: 'Data Cleaner', desc: 'Clean broken datasets', reward: 50, diff: 'Medium', time: '10m' },
        { title: 'SQL Arena', desc: 'Advanced SQL practice missions', reward: 100, diff: 'Hard', time: '15m' },
        { title: 'Chart Detective', desc: 'Interpret complex graphs', reward: 50, diff: 'Easy', time: '5m' },
        { title: 'Prediction Lab', desc: 'Choose correct ML approach', reward: 150, diff: 'Elite', time: '20m' }
      ]
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={theme.isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Practice Arena</Text>
          <Text style={styles.headerSubtitle}>Choose your track and sharpen your skills</Text>
        </View>
        <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
          <Text style={styles.iconText}>{theme.isDark ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Weekly Boss Challenge */}
        <TouchableOpacity style={[styles.card, styles.bossCard]} activeOpacity={0.8}>
          <View style={styles.bossCardHeader}>
            <View style={styles.bossBadge}>
              <Text style={styles.bossBadgeText}>WEEKLY BOSS</Text>
            </View>
            <DifficultyBadge difficulty="Elite" />
          </View>
          <Text style={styles.bossTitle}>Production Outage</Text>
          <Text style={styles.bossDesc}>Login service crash detected. Investigate logs, isolate the root cause, and deploy a hotfix before the SLA is breached.</Text>
          <View style={styles.bossFooter}>
             <Text style={styles.bossReward}>Reward: +1500 XP</Text>
             <TouchableOpacity style={styles.bossPlayButton}>
               <Text style={styles.bossPlayText}>Engage</Text>
             </TouchableOpacity>
          </View>
        </TouchableOpacity>

        {/* Daily Challenges */}
        <Text style={styles.sectionTitle}>Daily Practice Missions</Text>
        <View style={styles.card}>
          {[
            { id: 1, title: 'Complete 3 QA Tasks', reward: 100 },
            { id: 2, title: 'Earn 100 XP', reward: 50 },
            { id: 3, title: 'Finish 1 DevOps Scenario', reward: 150 },
          ].map((mission, idx) => (
            <View key={mission.id} style={[styles.missionRow, idx === 2 && { borderBottomWidth: 0, paddingBottom: 0, marginBottom: 0 }]}>
              <View style={styles.missionLeft}>
                <View style={styles.bulletPoint} />
                <Text style={styles.missionTitle}>{mission.title}</Text>
              </View>
              <Text style={styles.missionReward}>+{mission.reward} XP</Text>
            </View>
          ))}
          <View style={styles.dailyBonusBanner}>
            <Text style={styles.dailyBonusText}>All Complete Bonus: +250 XP</Text>
          </View>
        </View>

        {/* Track Selection */}
        <Text style={styles.sectionTitle}>Active Tracks</Text>
        
        <View style={styles.trackGrid}>
          {tracks.map((track) => {
            const isExpanded = expandedTrack === track.id;
            return (
              <View key={track.id} style={[styles.card, styles.trackCardWrapper, isExpanded && { borderColor: theme.accent }]}>
                <TouchableOpacity 
                  style={styles.trackCardMain} 
                  activeOpacity={0.7}
                  onPress={() => toggleTrack(track.id)}
                >
                  <View style={styles.trackCardTop}>
                    <View style={styles.trackIconBg}>
                      <Text style={styles.trackIcon}>{track.icon}</Text>
                    </View>
                    <View style={styles.trackLevelBadge}>
                       <Text style={styles.trackLevelText}>Lvl {track.level}</Text>
                    </View>
                  </View>
                  
                  <Text style={styles.trackTitle}>{track.title}</Text>
                  
                  <View style={styles.trackStatsRow}>
                    <Text style={styles.trackStatText}>{track.challenges} tasks</Text>
                    <Text style={styles.trackStatDot}>•</Text>
                    <Text style={styles.trackStatText}>{track.xp} XP</Text>
                  </View>

                  <View style={styles.trackProgressContainer}>
                    <AnimatedProgressBar progress={track.progress} total={100} height={6} />
                  </View>
                  
                  <View style={styles.expandHint}>
                     <Text style={styles.expandHintText}>{isExpanded ? 'Hide Modes' : 'View Modes'}</Text>
                  </View>
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.expandedContent}>
                    {track.modes.map((mode, idx) => (
                      <TouchableOpacity key={idx} style={styles.modeCard} activeOpacity={0.8}>
                        <View style={styles.modeHeader}>
                          <Text style={styles.modeTitle}>{mode.title}</Text>
                          <DifficultyBadge difficulty={mode.diff} />
                        </View>
                        <Text style={styles.modeDesc}>{mode.desc}</Text>
                        <View style={styles.modeFooter}>
                          <Text style={styles.modeTime}>⏱ {mode.time}</Text>
                          <View style={styles.modeActionRow}>
                             <Text style={styles.modeReward}>+{mode.reward} XP</Text>
                             <View style={styles.modePlayBtn}>
                                <Text style={styles.modePlayText}>Play</Text>
                             </View>
                          </View>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </View>
        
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
          const isActive = item.id === 'compete';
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
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerLeft: {
    flex: 1,
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: theme.textPrimary,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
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
    paddingTop: 8,
  },
  card: {
    backgroundColor: theme.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 20,
    marginBottom: 24,
  },
  bossCard: {
    borderColor: theme.danger,
    borderWidth: 1,
    backgroundColor: theme.isDark ? '#1F1517' : '#FEF2F2',
  },
  bossCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  bossBadge: {
    backgroundColor: theme.danger,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  bossBadgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  bossTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.danger,
    marginBottom: 8,
  },
  bossDesc: {
    fontSize: 14,
    color: theme.textPrimary,
    lineHeight: 22,
    marginBottom: 20,
  },
  bossFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bossReward: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.danger,
  },
  bossPlayButton: {
    backgroundColor: theme.danger,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  bossPlayText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 16,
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
  bulletPoint: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.accent,
    marginRight: 12,
  },
  missionTitle: {
    fontSize: 15,
    color: theme.textPrimary,
    fontWeight: '500',
  },
  missionReward: {
    fontSize: 13,
    color: theme.accent,
    fontWeight: '700',
  },
  dailyBonusBanner: {
    backgroundColor: theme.accentSubtle,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  dailyBonusText: {
    color: theme.accent,
    fontWeight: '700',
    fontSize: 13,
  },
  trackGrid: {
    flexDirection: 'column',
    gap: 16,
  },
  trackCardWrapper: {
    padding: 0,
    marginBottom: 0,
    overflow: 'hidden',
  },
  trackCardMain: {
    padding: 20,
  },
  trackCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  trackIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackIcon: {
    fontSize: 24,
  },
  trackLevelBadge: {
    backgroundColor: theme.surfaceSecondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: theme.border,
  },
  trackLevelText: {
    color: theme.textSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
  trackTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 8,
  },
  trackStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  trackStatText: {
    fontSize: 13,
    color: theme.textSecondary,
    fontWeight: '500',
  },
  trackStatDot: {
    fontSize: 13,
    color: theme.border,
    marginHorizontal: 8,
  },
  trackProgressContainer: {
    marginBottom: 12,
  },
  expandHint: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: theme.surfaceSecondary,
    paddingTop: 12,
  },
  expandHintText: {
    color: theme.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  expandedContent: {
    backgroundColor: theme.surfaceSecondary,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  modeCard: {
    backgroundColor: theme.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.border,
  },
  modeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modeTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  modeDesc: {
    fontSize: 13,
    color: theme.textSecondary,
    marginBottom: 16,
    lineHeight: 18,
  },
  modeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modeTime: {
    fontSize: 12,
    color: theme.textSecondary,
    fontWeight: '500',
  },
  modeActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modeReward: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.accent,
  },
  modePlayBtn: {
    backgroundColor: theme.accentSubtle,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  modePlayText: {
    color: theme.accent,
    fontWeight: '700',
    fontSize: 13,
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

export default CompeteScreen;
