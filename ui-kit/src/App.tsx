import { View, StyleSheet, ScrollView } from 'react-native';
import CustomText from './components/CustomText';
import CustomButton from './components/CustomButton';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const App = () => {
  const handleButtonPress = () => {
    alert('Custom Button Pressed!');
  };

  return (
    <View style={styles.container}>
      <Navbar />

      <ScrollView contentContainerStyle={styles.contentContainer}>
        <CustomText style={styles.headerText}>UI Kit Showcase</CustomText>
        <View style={styles.componentWrapper}>
          <CustomText>This is a default CustomText component.</CustomText>
        </View>
        <View style={styles.componentWrapper}>
          <CustomText >This text has custom styling.</CustomText>
        </View>
        <View style={styles.componentWrapper}>
          <CustomButton
            title="Styled Button"
            onPress={handleButtonPress}
           
            textStyle={styles.customButtonTextStyle}
          />
        </View>
      </ScrollView>

      <Footer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  contentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    paddingTop: 30,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#2c3e50',
  },
  componentWrapper: {
    marginBottom: 20,
    width: '80%',
    alignItems: 'center',
  },
  styledText: {
    color: 'purple',
    fontSize: 20,
    fontWeight: 'bold',
  },
  customButtonStyle: {
    backgroundColor: '#28a745',
    borderRadius: 10,
    paddingHorizontal: 25,
  },
  
  customButtonTextStyle: {
    fontSize: 18,
  },
});

export default App;