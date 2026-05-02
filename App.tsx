import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { getFontFamily } from './assets/fonts/helper';
const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text style={{ fontSize: 50, fontFamily: getFontFamily('Inter', 100) }}>
          Hello World
        </Text>
        <Text style={{ fontSize: 50, fontFamily: 'Inter18pt-Thin' }}>
          Hello World
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};
export default App;
