// app/premium.tsx
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { usePremium } from '../Providers/PremiumProvider';

export default function PremiumScreen() {
  const router = useRouter();
  const { isPremium, setPremium } = usePremium();

  const handleUpgrade = async () => {
    if (isPremium) {
      Alert.alert("You're already Premium 🎉");
      return;
    }

    // TODO: plug real payment here later (RevenueCat / IAP)
    await setPremium(true);

    Alert.alert(
      'Premium unlocked 🎉',
      'You now have unlimited items and all Premium features.',
      [
        {
          text: 'Awesome',
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <View style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>PREMIUM</Text>
        </View>

        {/* Title */}
        <Text style={styles.title}>Unlock KeepUp Premium</Text>
        <Text style={styles.subtitle}>
          Stop losing track of your stuff. Get smart reminders, history,
          and protection for your most important items.
        </Text>

        {/* Features card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>What you get</Text>

          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>⏰</Text>
            <View style={styles.featureTextBlock}>
              <Text style={styles.featureTitle}>Smart auto-reminders</Text>
              <Text style={styles.featureText}>
                Get notified when items are overdue so you don&apos;t forget to
                ask them back.
              </Text>
            </View>
          </View>

          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>📲</Text>
            <View style={styles.featureTextBlock}>
              <Text style={styles.featureTitle}>1-tap return messages</Text>
              <Text style={styles.featureText}>
                Ready-made WhatsApp / SMS templates so you can remind people
                without awkward texts.
              </Text>
            </View>
          </View>

          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>☁️</Text>
            <View style={styles.featureTextBlock}>
              <Text style={styles.featureTitle}>Cloud backup & sync</Text>
              <Text style={styles.featureText}>
                Keep your list safe and synced across all your devices.
              </Text>
            </View>
          </View>

          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>📸</Text>
            <View style={styles.featureTextBlock}>
              <Text style={styles.featureTitle}>Photos & receipts</Text>
              <Text style={styles.featureText}>
                Attach photos and auto-generated receipts for expensive items.
              </Text>
            </View>
          </View>

          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>📊</Text>
            <View style={styles.featureTextBlock}>
              <Text style={styles.featureTitle}>Borrower history</Text>
              <Text style={styles.featureText}>
                See who borrows the most, who returns late, and total value per
                person.
              </Text>
            </View>
          </View>

          <View style={styles.featureRow}>
            <Text style={styles.featureIcon}>💰</Text>
            <View style={styles.featureTextBlock}>
              <Text style={styles.featureTitle}>Unlimited items</Text>
              <Text style={styles.featureText}>
                No caps. Track every hoodie, charger, camera and loan.
              </Text>
            </View>
          </View>
        </View>

        {/* Pricing box */}
        <View style={styles.pricingBox}>
          <Text style={styles.priceMain}>₪12.99</Text>
          <Text style={styles.priceSubtitle}>one-time, lifetime access</Text>
          <Text style={styles.priceNote}>
            No subscription. No hidden fees. Just peace of mind.
          </Text>
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.primaryButton} onPress={handleUpgrade}>
          <Text style={styles.primaryButtonText}>
            {isPremium ? 'You are Premium' : 'Go Premium'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.secondaryButtonText}>Maybe later</Text>
        </TouchableOpacity>

        <Text style={styles.footerNote}>
          You can keep using KeepUp for free with basic tracking. Upgrade
          anytime from the app.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#050816',
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  badge: {
    alignSelf: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#22C55E20',
    marginBottom: 12,
  },
  badgeText: {
    color: '#22C55E',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
  },
  title: {
    color: '#F9FAFB',
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  card: {
    marginTop: 24,
    backgroundColor: '#111827',
    borderRadius: 18,
    padding: 16,
  },
  cardTitle: {
    color: '#F9FAFB',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  featureRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  featureTextBlock: {
    flex: 1,
  },
  featureTitle: {
    color: '#E5E7EB',
    fontSize: 14,
    fontWeight: '600',
  },
  featureText: {
    color: '#9CA3AF',
    fontSize: 13,
    marginTop: 2,
    lineHeight: 18,
  },
  pricingBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: '#1F2937',
    alignItems: 'center',
  },
  priceMain: {
    color: '#F9FAFB',
    fontSize: 28,
    fontWeight: '800',
  },
  priceSubtitle: {
    color: '#9CA3AF',
    fontSize: 13,
    marginTop: 4,
  },
  priceNote: {
    color: '#9CA3AF',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  primaryButton: {
    marginTop: 20,
    backgroundColor: '#6366F1',
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#F9FAFB',
    fontWeight: '700',
    fontSize: 15,
  },
  secondaryButton: {
    marginTop: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#9CA3AF',
    fontSize: 13,
  },
  footerNote: {
    color: '#6B7280',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 16,
  },
});
