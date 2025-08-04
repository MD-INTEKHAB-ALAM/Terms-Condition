import React from 'react'
import { termsAndConditionsSections } from '../utils/TermsConditionsData'

function TermsCondition() {
  return (
    <div className="bg-[#f9fafb] dark:bg-[#1a1a1a] min-h-screen py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-300 rounded-3xl">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
          Terms & Conditions
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {termsAndConditionsSections.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-[#2a2a2a] border border-gray-200 dark:border-gray-700 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg transition duration-300"
            >
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
                {item.title}
              </h2>

              {item.content?.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300 text-[15px] leading-relaxed text-start">
                  {item.content.map((point, j) =>
                    point?.trim() ? (
                      <li key={j}>{point}</li>
                    ) : null
                  )}
                </ul>
              )}

              {item.desc && (
                <p className="text-gray-700 dark:text-gray-300 text-[15px] leading-relaxed mt-4 text-start">
                  {item.desc}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TermsCondition
