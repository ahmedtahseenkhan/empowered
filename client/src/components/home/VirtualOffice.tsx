import { Mentor_dashboard } from '../../assets';

const VirtualOffice = () => {
    return (
        <section
            id="virtual-office"
            aria-labelledby="virtual-office-title"
            className="scroll-mt-24 bg-white border-y border-[#F0EAF4]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 grid items-center gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
                <div>
                    <p className="text-[11px] md:text-xs font-bold uppercase tracking-[0.16em] text-primary-900">
                        Built for independent mentors
                    </p>
                    <h2
                        id="virtual-office-title"
                        className="mt-3 text-[1.75rem] leading-tight sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-gray-900"
                    >
                        Your Virtual Office.
                        <br />
                        Your Rates. Your Students.
                    </h2>
                    <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-600 max-w-lg">
                        Profiles, bookings, sessions, notes, and payments in one place, plus opportunities to get
                        discovered.
                    </p>
                    <p className="mt-5 text-sm font-semibold text-primary-900">Your practice stays yours.</p>
                </div>

                <figure className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-[0_12px_34px_rgba(44,11,76,0.08)]">
                    <img
                        src={Mentor_dashboard}
                        alt="EmpowerEd mentor dashboard: the Sessions page with upcoming and past sessions, and the sidebar for courses, students, notes, analytics and payments"
                        className="w-full h-auto"
                        loading="lazy"
                        decoding="async"
                    />
                    <figcaption className="px-4 py-2.5 text-xs text-gray-500 border-t border-gray-100">
                        From EmpowerEd&apos;s mentor dashboard
                    </figcaption>
                </figure>
            </div>
        </section>
    );
};

export default VirtualOffice;
