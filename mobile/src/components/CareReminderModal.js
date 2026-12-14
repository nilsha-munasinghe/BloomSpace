import React from 'react';
import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';

// Configure a local flower-care reminder.
export default function CareReminderModal({
  visible, onClose, flowers, reminderFlowerId, setReminderFlowerId,
  reminderTask, setReminderTask, reminderFrequency, setReminderFrequency,
  reminderTime, setReminderTime, addCareReminder, styles,
}) {
  return (
<Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={() => onClose()}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.reminderSheet}>
            <View style={styles.detailHandle} />
            <View style={styles.identifyModalHeader}>
              <View style={styles.identifyModalTitleCopy}>
                <Text style={styles.identifyModalTitle}>Care reminders</Text>
                <Text style={styles.identifyModalSubtitle}>A little routine for a happy garden 🌿</Text>
              </View>
              <TouchableOpacity style={styles.modalCloseButton} onPress={() => onClose()}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.reminderFieldLabel}>CHOOSE A FLOWER</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.reminderChoiceList}>
              {flowers.map((flower) => (
                <TouchableOpacity key={flower.id} onPress={() => setReminderFlowerId(flower.id)} style={[styles.reminderChoiceChip, reminderFlowerId === flower.id && styles.reminderChoiceChipSelected]}>
                  <Text style={[styles.reminderChoiceText, reminderFlowerId === flower.id && styles.reminderChoiceTextSelected]}>{flower.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <Text style={styles.reminderFieldLabel}>WHAT SHOULD BLOOMSPACE REMIND YOU?</Text>
            <View style={styles.reminderOptionRow}>
              {['Watering', 'Fertilising', 'Pruning'].map((task) => (
                <TouchableOpacity key={task} onPress={() => setReminderTask(task)} style={[styles.reminderOption, reminderTask === task && styles.reminderOptionSelected]}>
                  <Text style={[styles.reminderOptionText, reminderTask === task && styles.reminderOptionTextSelected]}>{task}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.reminderFieldLabel}>REPEAT</Text>
            <View style={styles.reminderOptionRow}>
              {['Daily', 'Weekly'].map((frequency) => (
                <TouchableOpacity key={frequency} onPress={() => setReminderFrequency(frequency)} style={[styles.reminderOption, reminderFrequency === frequency && styles.reminderOptionSelected]}>
                  <Text style={[styles.reminderOptionText, reminderFrequency === frequency && styles.reminderOptionTextSelected]}>{frequency}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.reminderFieldLabel}>REMINDER TIME</Text>
            <View style={styles.reminderOptionRow}>
              {[{ label: '8:00 AM', value: '08:00' }, { label: '5:00 PM', value: '17:00' }].map((time) => (
                <TouchableOpacity key={time.value} onPress={() => setReminderTime(time.value)} style={[styles.reminderOption, reminderTime === time.value && styles.reminderOptionSelected]}>
                  <Text style={[styles.reminderOptionText, reminderTime === time.value && styles.reminderOptionTextSelected]}>{time.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.reminderHelpText}>You can remove a reminder any time from My garden. Watering needs can change with rain and soil moisture, so always check your plant first.</Text>
            <TouchableOpacity style={styles.reminderPrimaryButton} onPress={addCareReminder}>
              <Text style={styles.reminderPrimaryButtonText}>Save my reminder  ✿</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
  );
}
