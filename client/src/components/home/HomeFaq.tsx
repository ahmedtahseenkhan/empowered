import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

interface FaqEntry {
    question: string;
    answer: React.ReactNode;
}

const faqs: FaqEntry[] = [
    {
        question: 'Do I need an account to find a mentor?',
        answer: (
            <>
                Yes, a free learner account, and it takes about a minute. Once you&apos;re in, choose your category,
                goals and preferences, and we show you matched mentors with their rates and availability.
            </>
        ),
    },
    {
        question: 'Are 25-minute introductory sessions available?',
        answer: (
            <>
                Some mentors offer a free 25-minute introductory session so you can meet before booking paid sessions.
                When a mentor offers one, you&apos;ll see it on their profile with bookable times.
            </>
        ),
    },
    {
        question: 'Can mentors bring their own students?',
        answer: (
            <>
                Yes. EmpowerEd is a virtual office for independent experts. Manage sessions, notes and payments with the
                students you already teach, and get discovered by new ones through the mentor directory.
            </>
        ),
    },
    {
        question: 'Is there a commission on mentor earnings?',
        answer: (
            <>
                No. EmpowerEd does not take a marketplace commission on your sessions. Payment processing fees may
                still apply; see the{' '}
                <Link to="/mentor-agreement" className="text-primary-900 underline underline-offset-2">
                    mentor agreement
                </Link>{' '}
                for the details.
            </>
        ),
    },
];

const HomeFaq = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section aria-labelledby="home-faq-title" className="bg-[#FBFAFE]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
                <h2
                    id="home-faq-title"
                    className="text-center text-[1.75rem] sm:text-4xl font-bold tracking-tight text-gray-900"
                >
                    Frequently asked questions
                </h2>

                <div className="mt-8 md:mt-10 max-w-3xl mx-auto border-t border-gray-200">
                    {faqs.map((item, index) => {
                        const isOpen = openIndex === index;
                        const panelId = `home-faq-panel-${index}`;
                        const buttonId = `home-faq-button-${index}`;
                        return (
                            <div key={item.question} className="border-b border-gray-200">
                                <h3>
                                    <button
                                        type="button"
                                        id={buttonId}
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        className="flex w-full items-center justify-between gap-5 py-4 md:py-5 text-left text-sm sm:text-base font-semibold text-gray-900 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                                    >
                                        <span>{item.question}</span>
                                        <Plus
                                            aria-hidden="true"
                                            className={`h-5 w-5 flex-shrink-0 text-primary-900 motion-safe:transition-transform motion-safe:duration-200 ${
                                                isOpen ? 'rotate-45' : ''
                                            }`}
                                        />
                                    </button>
                                </h3>
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    hidden={!isOpen}
                                    className="pb-5 text-sm sm:text-[15px] leading-relaxed text-gray-600 max-w-2xl"
                                >
                                    {item.answer}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <p className="mt-8 text-center text-sm text-gray-600">
                    More questions?{' '}
                    <Link to="/faqs" className="font-semibold text-primary-900 underline underline-offset-4">
                        Read the full FAQ
                    </Link>
                </p>
            </div>
        </section>
    );
};

export default HomeFaq;
