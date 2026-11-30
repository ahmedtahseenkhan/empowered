import { Link } from 'react-router-dom';
import { Mentor_dashboard } from '../../assets';

const learnerCategories = ['Academic Tutoring', 'Skill Development', 'Life Coaching'];

const kickerClass = 'text-[11px] md:text-xs font-bold uppercase tracking-[0.16em]';
const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500';

const HeroSection = () => {
    return (
        <section className="relative overflow-hidden bg-[#FBFAFE]" aria-labelledby="home-hero-title">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,rgba(74,20,140,0.08),transparent_62%)]"
            />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 md:pt-20 md:pb-20">
                <div className="max-w-3xl mx-auto text-center">
                    <p className={`${kickerClass} text-primary-900 mb-4`}>EmpowerEd Learnings</p>
                    <h1
                        id="home-hero-title"
                        className="text-[2.25rem] leading-[1.12] sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-gray-900"
                    >
                        A virtual office for experts.
                        <br />
                        <span className="text-primary-900">A place to find them.</span>
                    </h1>
                    <p className="mt-5 text-base md:text-lg text-gray-600 max-w-xl mx-auto">
                        Business tools for independent mentors. Personal guidance for learners.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2 md:gap-6 mt-10 md:mt-12">
                    {/* Mentor path */}
                    <article className="relative bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-[0_9px_27px_rgba(46,10,73,0.05)] transition-shadow duration-200 hover:shadow-[0_14px_36px_rgba(46,10,73,0.09)]">
                        <span aria-hidden="true" className="absolute top-0 left-6 right-6 h-1 rounded-b-lg bg-primary-900" />
                        <p className={`${kickerClass} text-primary-900`}>For independent experts</p>
                        <h2 className="mt-3 text-[1.75rem] sm:text-3xl font-bold tracking-tight text-gray-900">I&apos;m a Mentor</h2>
                        <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-md md:min-h-[3rem]">
                            Manage your practice, stay visible, and own your client relationships.
                        </p>

                        <div className="mt-6 mb-5 h-28 sm:h-36 rounded-2xl overflow-hidden border border-gray-100 bg-primary-50">
                            <img
                                src={Mentor_dashboard}
                                alt="EmpowerEd mentor dashboard, Sessions page"
                                className="w-full h-full object-cover object-left-top"
                                loading="eager"
                                decoding="async"
                            />
                        </div>

                        <Link
                            to="/work-with-us"
                            className={`flex w-full items-center justify-center rounded-full bg-primary-900 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors duration-150 hover:bg-primary-800 ${focusRing}`}
                        >
                            Join as a Mentor
                        </Link>

                        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm">
                            <a
                                href="#virtual-office"
                                className={`text-primary-900 underline decoration-primary-200 underline-offset-4 hover:decoration-primary-900 rounded ${focusRing}`}
                            >
                                See the virtual office
                            </a>
                            <Link
                                to="/book-demo"
                                className={`text-primary-900 underline decoration-primary-200 underline-offset-4 hover:decoration-primary-900 rounded ${focusRing}`}
                            >
                                Book a 15-minute demo
                            </Link>
                        </div>
                    </article>

                    {/* Learner path */}
                    <article className="relative bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-[0_9px_27px_rgba(46,10,73,0.05)] transition-shadow duration-200 hover:shadow-[0_14px_36px_rgba(46,10,73,0.09)]">
                        <span aria-hidden="true" className="absolute top-0 left-6 right-6 h-1 rounded-b-lg bg-[#F8BE30]" />
                        <p className={`${kickerClass} text-[#8F6400]`}>For learners and families</p>
                        <h2 className="mt-3 text-[1.75rem] sm:text-3xl font-bold tracking-tight text-gray-900">I&apos;m a Learner</h2>
                        <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-md md:min-h-[3rem]">
                            Find the right tutor, coach or instructor for your goals.
                        </p>

                        <ul
                            aria-label="What you can find"
                            className="mt-6 mb-5 h-28 sm:h-36 rounded-2xl bg-[#FFF9E9] flex flex-wrap content-center justify-center gap-2 px-4 py-3"
                        >
                            {learnerCategories.map((category) => (
                                <li
                                    key={category}
                                    className="rounded-full border border-[#ECDAB5] bg-white px-3 py-2 text-xs sm:text-sm text-[#523F23] whitespace-nowrap"
                                >
                                    {category}
                                </li>
                            ))}
                        </ul>

                        <Link
                            to="/find-mentor"
                            className={`flex w-full items-center justify-center rounded-full bg-[#F8BE30] px-6 py-3.5 text-sm sm:text-base font-semibold text-gray-900 transition-colors duration-150 hover:bg-[#FFCD43] ${focusRing}`}
                        >
                            Find Your Perfect Mentor
                        </Link>

                        <p className="mt-4 text-center text-xs sm:text-sm text-gray-500">
                            Explore 25-minute introductory sessions where available.
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
