import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Step 7: Configure StatusBar */}
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />

      {/* Main Flexbox Container */}
      <View style={styles.container}>
        
        {/* Step 5: Header Section */}
        <View style={styles.header}>
          {/* Step 2: Local Circular Image */}
          <Image
            source={require('./assets/profile.jpg')}
            style={styles.profileImage}
          />
          <Text style={styles.name}>Alliah Yu</Text>
          <Text style={styles.course}>BS Information Technology</Text>
        </View>

        {/* Step 5 & 6: Scrollable Body Section */}
        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.bodyContent}
        >
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.bioText}>
            Hi! I am a BS Information Technology student who is just taking things
            one step at a time. Coding isn’t really my strongest suit yet, so I’m
            still learning the ropes and figuring out how everything fits
            together at my own pace.
          </Text>
          <Text style={styles.bioText}>
            What actually catches my interest is UI and UX design—I enjoy paying
            attention to how apps look, feel, and stay easy for people to use.
            Right now, I’m exploring simple layouts and visual details while
            slowly getting the hang of building mobile screens.
          </Text>

          <Text style={styles.sectionTitle}>Hobbies</Text>
          <View style={styles.listContainer}>
            <Text style={styles.listItem}>• walking</Text>
            <Text style={styles.listItem}>• Doomscrolling</Text>
            <Text style={styles.listItem}>• Watching</Text>
            <Text style={styles.listItem}>• Exploring UI Design</Text>
            <Text style={styles.listItem}>• Listening to Music</Text>
          </View>

          {/* Step 3: Online Image */}
          <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
          <View style={styles.onlineImageRow}>
            <Image
              source={{
                uri: 'https://reactnative.dev/img/tiny_logo.png',
              }}
              style={styles.onlineImage}
            />
            <Text style={styles.captionText}>(image loaded from a URL)</Text>
          </View>
        </ScrollView>

        {/* Step 5: Fixed Footer Section */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Alliah Yu</Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

// Step 4: All styles organized inside StyleSheet.create()
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#2c3e50',
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: '#f4f6f8',
  },
  header: {
    backgroundColor: '#34495e',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55, // Half of width/height makes a circle
    borderWidth: 3,
    borderColor: '#ecf0f1',
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  course: {
    fontSize: 15,
    color: '#bdc3c7',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 20,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 12,
    marginBottom: 8,
  },
  bioText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333333',
    marginBottom: 12,
  },
  listContainer: {
    marginBottom: 12,
    paddingLeft: 8,
  },
  listItem: {
    fontSize: 15,
    color: '#333333',
    marginBottom: 6,
  },
  onlineImageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  onlineImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#e0e0e0',
    marginRight: 14,
  },
  captionText: {
    fontSize: 13,
    color: '#7f8c8d',
    flexShrink: 1,
  },
  footer: {
    backgroundColor: '#34495e',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    color: '#ecf0f1',
    fontSize: 13,
  },
});