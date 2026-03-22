import { evaluateCondition } from '../src/lib/logic-engine';
import { TriggerCondition } from '../src/types/trigger';
import { WeatherData } from '../src/types/weather';

console.log('🧪 Bắt đầu chạy Quick Test cho Logic Engine...');

let passed = 0;
let failed = 0;

function assert(name: string, condition: boolean) {
  if (condition) {
    console.log(`✅ PASS: ${name}`);
    passed++;
  } else {
    console.error(`❌ FAIL: ${name}`);
    failed++;
  }
}

const mockData: WeatherData = {
  deviceId: 'device_1',
  temperature: 28,
  humidity: 70,
  light: 500,
  isRaining: false,
  timestamp: new Date().toISOString()
};

// Test 1: Nhiệt độ lớn hơn 25
const cond1: TriggerCondition = { type: 'temperature', operator: '>', value: 25 };
assert('Nhiệt độ > 25', evaluateCondition(cond1, mockData) === true);

// Test 2: Nhiệt độ nhỏ hơn 25
const cond2: TriggerCondition = { type: 'temperature', operator: '<', value: 25 };
assert('Nhiệt độ < 25', evaluateCondition(cond2, mockData) === false);

// Test 3: Độ ẩm lớn hơn hoặc bằng 70
const cond3: TriggerCondition = { type: 'humidity', operator: '>=', value: 70 };
assert('Độ ẩm >= 70', evaluateCondition(cond3, mockData) === true);

// Test 4: Đang mưa (isRaining == true)
const cond4: TriggerCondition = { type: 'isRaining', operator: '==', value: true };
assert('Trời đang mưa (isRaining == true)', evaluateCondition(cond4, mockData) === false);

console.log('\n📊 Kết quả tổng hợp:');
console.log(`✅ ${passed} tests đạt`);
if (failed > 0) {
  console.log(`❌ ${failed} test không đạt`);
  process.exit(1);
} else {
  console.log('🎉 TẤT CẢ TEST ĐỀU PASS!');
  process.exit(0);
}
