'use client';

import { useState } from 'react';

// 定义人格类型
type PersonalityType = '大胆冒险家' | '甜酷爱好者' | '健康达人' | '手工咖啡控';

// 问题类型定义
interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    personality: PersonalityType;
  }[];
}

// 结果类型定义
interface Result {
  personality: PersonalityType;
  coffee: string;
  tagline: string;
  image: string;
  score: number;
  percentage: number;
}

// 问题数据
const questions: Question[] = [
  {
    id: 1,
    text: '周末追剧你最喜欢什么类型？',
    options: [
      { text: '🎬 动作冒险/科幻大片，越刺激越好', personality: '大胆冒险家' },
      { text: '🍰 甜宠偶像剧/治愈动画，越甜越开心', personality: '甜酷爱好者' },
      { text: '🌿 纪录片/自然科普，既能放松又能涨知识', personality: '健康达人' },
      { text: '☕ 精品悬疑/文艺片，有深度有细节才有意思', personality: '手工咖啡控' },
    ],
  },
  {
    id: 2,
    text: '去环球影城你第一个冲什么项目？',
    options: [
      { text: '🎢 过山车/哈利波特禁忌之旅，要最刺激的', personality: '大胆冒险家' },
      { text: '🧈 黄油啤酒/小黄人周边，先吃先买可爱的东西', personality: '甜酷爱好者' },
      { text: '🚶 园区散步/看表演，轻松逛逛就好', personality: '健康达人' },
      { text: '📝 先做攻略把热门项目都按最优路线刷完', personality: '手工咖啡控' },
    ],
  },
  {
    id: 3,
    text: '朋友约你出去玩，你更喜欢哪种活动？',
    options: [
      { text: '🔍 密室逃脱/剧本杀，烧脑又刺激', personality: '大胆冒险家' },
      { text: '📸 网红店打卡/拍美照，好看最重要', personality: '甜酷爱好者' },
      { text: '🏕️ 徒步/露营/户外运动，亲近自然', personality: '健康达人' },
      { text: '✋ 手作体验/精品咖啡探店，慢慢享受过程', personality: '手工咖啡控' },
    ],
  },
  {
    id: 4,
    text: '你pick哪种度假方式？',
    options: [
      { text: '🧗 去探险/蹦极/徒步，挑战新东西', personality: '大胆冒险家' },
      { text: '🏖️ 去海边度假/网红城市打卡，怎么舒服怎么来', personality: '甜酷爱好者' },
      { text: '🏡 回老家/近郊休闲，饮食作息规律最重要', personality: '健康达人' },
      { text: '🏛️ 深度文化游，逛遍当地博物馆和特色小店', personality: '手工咖啡控' },
    ],
  },
  {
    id: 5,
    text: '下面哪种电影设定最吸引你？',
    options: [
      { text: '🦸 超级英雄拯救世界，动作戏拉满', personality: '大胆冒险家' },
      { text: '💖 奇幻爱情童话，画面美剧情甜', personality: '甜酷爱好者' },
      { text: '🌳 人与自然和谐共生的治愈故事', personality: '健康达人' },
      { text: '🕵️ 剧情层层反转的烧脑悬疑片', personality: '手工咖啡控' },
    ],
  },
  {
    id: 6,
    text: '如果可以拥有一个超能力，你选哪个？',
    options: [
      { text: '✈️ 瞬间移动，想去哪就去哪冒险', personality: '大胆冒险家' },
      { text: '🍬 点石成糖，永远有吃不完的好吃的', personality: '甜酷爱好者' },
      { text: '💊 治愈能力，能让所有人都健康开心', personality: '健康达人' },
      { text: '🧠 过目不忘，学什么都很快精通', personality: '手工咖啡控' },
    ],
  },
];

// 人格咖啡对应信息
const personalityInfo: Record<PersonalityType, Omit<Result, 'score' | 'percentage'>> = {
  '大胆冒险家': {
    personality: '大胆冒险家',
    coffee: '双倍浓缩咖啡',
    tagline: '你生来就爱浓烈的体验',
    image: '/espresso.jpg',
  },
  '甜酷爱好者': {
    personality: '甜酷爱好者',
    coffee: '焦糖拿铁',
    tagline: '人生苦短，何必喝苦的',
    image: '/caramel-latte.jpg',
  },
  '健康达人': {
    personality: '健康达人',
    coffee: '燕麦奶美式',
    tagline: '每一口都很养生',
    image: '/oat-americano.jpg',
  },
  '手工咖啡控': {
    personality: '手工咖啡控',
    coffee: '手冲单品咖啡',
    tagline: '你很清楚自己喜欢什么',
    image: '/pour-over.jpg',
  },
};

export default function Home() {
  // 状态管理
  const [currentStep, setCurrentStep] = useState<'welcome' | 'quiz' | 'results'>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);
  const [results, setResults] = useState<Result[]>([]);

  // 开始答题
  const startQuiz = () => {
    setCurrentStep('quiz');
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  // 选择答案
  const selectOption = (personality: PersonalityType) => {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      // 还有下一题
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // 所有题答完了，计算结果
      calculateResults(newAnswers);
      setCurrentStep('results');
    }
  };

  // 计算结果
  const calculateResults = (userAnswers: PersonalityType[]) => {
    // 统计得分
    const scores: Record<PersonalityType, number> = {
      '大胆冒险家': 0,
      '甜酷爱好者': 0,
      '健康达人': 0,
      '手工咖啡控': 0,
    };

    userAnswers.forEach(answer => {
      scores[answer]++;
    });

    // 计算百分比
    const total = userAnswers.length;
    const calculatedResults: Result[] = Object.keys(scores).map(key => {
      const personality = key as PersonalityType;
      const score = scores[personality];
      return {
        ...personalityInfo[personality],
        score,
        percentage: Math.round((score / total) * 100),
      };
    });

    // 按百分比排序
    calculatedResults.sort((a, b) => b.percentage - a.percentage);
    setResults(calculatedResults);
  };

  // 重新测试
  const restartQuiz = () => {
    startQuiz();
  };

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* 欢迎页 */}
      {currentStep === 'welcome' && (
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border-2 border-border">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              ☕ 你的咖啡人格是什么？
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              完成6道趣味测试，看看你最适合哪款咖啡~
            </p>
            <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-blue-100 to-amber-100 rounded-full flex items-center justify-center text-5xl">
              🥤
            </div>
          </div>

          <button
            onClick={startQuiz}
            className="w-full py-4 px-6 bg-primary hover:bg-primary/90 text-white font-semibold text-lg rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          >
            开始测试
          </button>
        </div>
      )}

      {/* 答题页 */}
      {currentStep === 'quiz' && (
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border-2 border-border">
          {/* 进度条 */}
          <div className="w-full h-2 bg-gray-100 rounded-full mb-8 overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mb-2 text-sm text-gray-500 font-medium">
            第 {currentQuestionIndex + 1} 题 / 共 {questions.length} 题
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground">
            {currentQuestion.text}
          </h2>

          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => selectOption(option.personality)}
                className="w-full p-5 text-left bg-white hover:bg-gray-50 border-2 border-border hover:border-primary rounded-xl font-medium text-lg transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 结果页 */}
      {currentStep === 'results' && (
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 border-2 border-border">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">
              🎉 你的咖啡人格结果
            </h1>
            <p className="text-gray-600">
              你最像{results[0]?.coffee || ''}！
            </p>
          </div>

          {/* 最高匹配结果 */}
          {results[0] && (
            <div className="mb-10 bg-gradient-to-r from-blue-50 to-amber-50 rounded-xl p-6 border border-blue-100">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-full md:w-1/3 h-48 rounded-lg overflow-hidden shadow-md">
                  <img
                    src={results[0].image}
                    alt={results[0].coffee}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full font-semibold mb-3">
                    {results[0].percentage}% 匹配
                  </div>
                  <h2 className="text-2xl font-bold mb-2">
                    {results[0].personality}
                  </h2>
                  <p className="text-xl mb-4 text-gray-700 font-medium">
                    {results[0].coffee}
                  </p>
                  <p className="text-gray-600">
                    "{results[0].tagline}"
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 其他结果 */}
          <div className="space-y-4 mb-8">
            <h3 className="text-xl font-semibold mb-4">其他维度</h3>
            {results.slice(1).map((result, index) => (
              <div key={index} className="flex flex-col sm:flex-row gap-4 items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={result.image}
                    alt={result.coffee}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 w-full">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold">{result.personality} · {result.coffee}</div>
                    <div className="text-primary font-bold">{result.percentage}%</div>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary/60"
                      style={{ width: `${result.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={restartQuiz}
            className="w-full py-4 px-6 bg-primary hover:bg-primary/90 text-white font-semibold text-lg rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
          >
            重新测试
          </button>
        </div>
      )}
    </div>
  );
}
