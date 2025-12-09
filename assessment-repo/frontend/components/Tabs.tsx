"use client";

import { useState, ReactNode } from "react";

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
}

export default function Tabs({ tabs, defaultTab }: TabsProps) {
  const [activeTab, setActiveTab] = useState<string>(defaultTab || tabs[0]?.id || "");

  return (
    <div className="w-full">
      {/* Tab Headers with enhanced design */}
      <div className="border-b-2 border-gray-200/50 dark:border-gray-700/50 mb-6">
        <nav className="flex space-x-2" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative whitespace-nowrap py-3 px-6 font-semibold text-sm transition-all duration-200 rounded-t-xl
                ${
                  activeTab === tab.id
                    ? "text-blue-600 dark:text-blue-400 bg-gradient-to-b from-blue-50 to-transparent dark:from-blue-900/20 dark:to-transparent"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                }
              `}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content with fade animation */}
      <div className="mt-6 animate-in fade-in duration-300">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
}
