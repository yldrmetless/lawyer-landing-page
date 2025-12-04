"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    id: 1,
    question: "Ne tür davalarla ilgileniyorsunuz?",
    answer:
      "Aile hukuku, iş hukuku, vergi hukuku, gayrimenkul hukuku ve ticaret hukuku gibi birçok alanda dava ve danışmanlık hizmeti sunuyoruz. İhtiyacınız olan alana göre size özel hukuki çözüm üretiyoruz.",
  },
  {
    id: 2,
    question: "Bir davanın çözülmesi ne kadar sürer?",
    answer:
      "Bir davanın süresi; dava türüne, mahkeme yoğunluğuna, delillerin toplanma sürecine ve karşı tarafın tutumuna göre değişir. Ortalama olarak birkaç aydan birkaç yıla kadar sürebilir. İlk görüşmede sürecin tahmini zamanlaması hakkında sizi detaylı olarak bilgilendiriyoruz.",
  },
  {
    id: 3,
    question: "Yasal belgelerin hazırlanmasında yardımcı olabilir misiniz?",
    answer:
      "Evet. Sözleşmeler, protokoller, ihtarnameler ve benzeri tüm hukuki belgelerin hazırlanması ve incelenmesi konusunda destek veriyoruz. Belgelerinizin mevzuata uygun, haklarınızı koruyan ve riskleri azaltan şekilde düzenlenmesini sağlıyoruz.",
  },
  {
    id: 4,
    question: "İlk görüşmeye ne getirmeliyim?",
    answer:
      "İlk görüşmeye gelirken konuyla ilgili mevcut tüm belgeleri (sözleşmeler, yazışmalar, resmi evraklar, önceki mahkeme kararları vb.) yanınızda getirmeniz faydalı olur. Ayrıca, yaşadığınız süreci tarih sırasına göre kısaca not almanız görüşmenin daha verimli geçmesini sağlar.",
  },
  {
    id: 5,
    question: "Bireyler ve işletmeler için davalarla ilgileniyor musunuz?",
    answer:
      "Evet, çeşitli hukuki konularda hem bireyleri hem de işletmeleri temsil ediyoruz. Aile hukuku ve miras planlaması gibi kişisel hukuki konularda veya kurumsal uyum ve vergi hukuku gibi iş ile ilgili konularda yardıma ihtiyacınız olursa, size yardımcı olmak için buradayız.",
  },
];

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const answerVariants = {
  hidden: {
    opacity: 0,
    height: 0,
  },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.25,
      ease: "easeInOut",
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.25,
      ease: "easeInOut",
    },
  },
};

// Plus Icon
const PlusIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

// Minus Icon
const MinusIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14" />
  </svg>
);

export default function FAQSection() {
  // Last item (index 4) is open by default
  const [activeIndex, setActiveIndex] = useState<number | null>(4);

  const toggleItem = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <motion.section
      className="py-16 md:py-20 bg-white"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="max-w-[1100px] mx-auto px-4 md:px-6">
        {/* Heading Block */}
        <div className="text-center mb-8 md:mb-12">
          {/* Small Label */}
          <span className="text-law-orange font-medium text-lg md:text-2xl tracking-wide">
            Sıkça Sorulan Sorular
          </span>

          {/* Main Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2">
            Görüşler ve Açıklamalar
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className="divide-y divide-gray-200">
          {faqs.map((faq, index) => (
            <div key={faq.id} className="py-5">
              {/* Question Row */}
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-start justify-between gap-4 text-left cursor-pointer select-none group"
                aria-expanded={activeIndex === index}
              >
                {/* Question Text */}
                <span className="text-base md:text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                  {faq.question}
                </span>

                {/* Plus/Minus Icon */}
                <span className="text-law-orange flex-shrink-0 mt-0.5">
                  {activeIndex === index ? <MinusIcon /> : <PlusIcon />}
                </span>
              </button>

              {/* Answer (animated) */}
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    variants={answerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-gray-600 text-sm md:text-base leading-relaxed pr-10">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

