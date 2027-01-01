import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Calendar } from 'react-native-calendars';
import { useState } from 'react';
import { formatMonthYear } from '../../utils/formatDate';
import { colors, spacing, radii, typography, shadows } from '../../constants/theme';

export default function CalendarScreen() {
  const [currentMonth, setCurrentMonth] = useState(new Date().toISOString().split('T')[0]);

  const onMonthChange = (month) => {
    setCurrentMonth(month.dateString);
  };

  const moveMonth = (direction) => {
    const date = new Date(currentMonth);
    date.setMonth(date.getMonth() + (direction === 'prev' ? -1 : 1));
    setCurrentMonth(date.toISOString().split('T')[0]);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={typography.title}>Calendar</Text>
          <Text style={styles.subtitle}>Plan your outfits</Text>
        </View>

        <View style={styles.calendarContainer}>
          <View style={styles.customHeader}>
            <TouchableOpacity onPress={() => moveMonth('prev')} style={styles.arrowButton}>
              <Text style={styles.arrow}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.monthText}>{formatMonthYear(currentMonth)}</Text>
            <TouchableOpacity onPress={() => moveMonth('next')} style={styles.arrowButton}>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.tapInstruction}>Tap a day to add a look</Text>

          <Calendar
            current={currentMonth}
            markedDates={{}}
            theme={{
              calendarBackground: colors.surface,
              textSectionTitleColor: colors.text.secondary,
              selectedDayBackgroundColor: colors.accent,
              selectedDayTextColor: colors.text.inverse,
              todayTextColor: colors.accent,
              dayTextColor: colors.text.primary,
              textDisabledColor: colors.text.muted,
              textDayFontSize: 16,
              textDayHeaderFontSize: 14,
            }}
            style={styles.calendar}
            hideExtraDays={true}
            hideArrows={true}
            onDayPress={(day) => {
              console.log('selected day', day);
            }}
            onMonthChange={onMonthChange}
            renderHeader={() => null}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.xxl,
    paddingTop: 40,
    paddingBottom: spacing.xl,
  },
  subtitle: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  calendarContainer: {
    margin: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radii.xl + 4,
    padding: spacing.xl,
    ...shadows.card,
  },
  customHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  arrowButton: {
    padding: spacing.md,
  },
  arrow: {
    fontSize: 32,
    color: colors.accent,
    fontWeight: 'bold',
  },
  monthText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  tapInstruction: {
    fontSize: 15,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  calendar: {
    borderRadius: radii.lg,
  },
});
