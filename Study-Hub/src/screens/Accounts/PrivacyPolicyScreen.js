import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { COLORS } from '../../theme/colors';
import SimpleHeader from '../../components/SimpleHeader';

const Section = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={styles.sectionBody}>{children}</Text>
  </View>
);

const PrivacyPolicyScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <SimpleHeader headerText="Privacy Policy" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Your Privacy Matters</Text>
          <Text style={styles.bannerSubtitle}>Last updated: June 2025</Text>
        </View>

        <Text style={styles.intro}>
          Welcome to Study Hub. This Privacy Policy explains how we collect, use,
          disclose, and safeguard your information when you use our application.
          Please read this policy carefully.
        </Text>

        <Section title="1. Information We Collect">
          We collect information you provide directly to us, such as your name,
          email address, and profile details when you register an account. We
          also collect usage data such as quiz results, study activity, and
          interaction with learning content to personalize your experience.
        </Section>

        <Section title="2. How We Use Your Information">
          We use the information we collect to:{'\n\n'}
          • Provide, maintain, and improve our services{'\n'}
          • Personalize your learning experience{'\n'}
          • Send you notifications and updates (if enabled){'\n'}
          • Monitor and analyze usage patterns{'\n'}
          • Ensure platform security and prevent fraud{'\n'}
          • Respond to your comments and questions
        </Section>

        <Section title="3. Information Sharing">
          We do not sell, trade, or rent your personal information to third
          parties. We may share anonymized, aggregated data for research or
          analytics purposes. Your data may be shared with trusted service
          providers who assist us in operating the application, subject to
          confidentiality agreements.
        </Section>

        <Section title="4. Data Storage & Security">
          Your data is stored on secure servers. We implement industry-standard
          security measures including encryption, secure connections (HTTPS/TLS),
          and regular security audits to protect your personal information from
          unauthorized access, alteration, or disclosure.
        </Section>

        <Section title="5. Location Services">
          If you enable Location Services, we collect your approximate location
          to provide location-based features. You can disable this at any time
          through your Privacy Settings. We do not share your precise location
          with any third party.
        </Section>

        <Section title="6. Your Rights & Choices">
          You have the right to:{'\n\n'}
          • Access and review your personal data{'\n'}
          • Request correction of inaccurate information{'\n'}
          • Request deletion of your account and data{'\n'}
          • Opt out of marketing communications{'\n'}
          • Control your profile visibility through Privacy Settings
        </Section>

        <Section title="7. Cookies & Tracking">
          We use cookies and similar technologies to enhance your experience,
          analyze usage, and remember your preferences. You can control cookie
          settings through your device or browser settings.
        </Section>

        <Section title="8. Children's Privacy">
          Our service is not directed to children under the age of 13. We do not
          knowingly collect personal information from children under 13. If you
          believe we have inadvertently collected such information, please contact
          us immediately.
        </Section>

        <Section title="9. Changes to This Policy">
          We may update this Privacy Policy from time to time. We will notify
          you of any material changes by updating the date at the top of this
          page and, where appropriate, notifying you within the app. Continued
          use of the app after changes constitutes acceptance of the updated policy.
        </Section>

        <Section title="10. Contact Us">
          If you have any questions or concerns about this Privacy Policy or our
          data practices, please contact us at:{'\n\n'}
          Email: privacy@studyhub.app{'\n'}
          Address: Study Hub, University Campus, Pakistan
        </Section>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Study Hub. All rights reserved.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  banner: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 13,
    color: COLORS.textWhite,
    opacity: 0.85,
  },
  intro: {
    fontSize: 14,
    color: COLORS.textLight,
    lineHeight: 22,
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
    backgroundColor: COLORS.gray200,
    borderRadius: 10,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginBottom: 8,
  },
  sectionBody: {
    fontSize: 14,
    color: COLORS.textPrimary,
    lineHeight: 22,
  },
  footer: {
    marginTop: 10,
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textLight,
  },
});

export default PrivacyPolicyScreen;
