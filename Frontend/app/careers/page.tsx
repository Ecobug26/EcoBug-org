import type { Metadata } from 'next'
import AppNavbar from '@/components/shared/AppNavbar'
import AppFooter from '@/components/shared/AppFooter'
import { offbit, offbitDot, sourceSerif } from '@/components/utils/utils'
import { jobs } from '@/data/jobs'
import type { Job } from '@/types/job'

export const metadata: Metadata = {
  title: 'Careers | EcoBug',
  description:
    'Join the EcoBug team — open roles in design, engineering and data science as we build sustainable landscape consultant software.',
}

const APPLY_EMAIL = 'connect.ecobug@gmail.com'

function getGmailComposeUrl(job: Job) {
  const subject = `Application: ${job.title}`
  const body = [
    `Hi EcoBug team,`,
    ``,
    `I would like to apply for the ${job.title} role.`,
    ``,
    `- Brief description:`,
    `- Education background:`,
    `- Previous experiences / projects / samples:`,
    `- Why I want to apply:`,
  ].join('\n')

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    APPLY_EMAIL
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function JobCard({ job }: { job: Job }) {
  return (
    <article className='w-full rounded-2xl p-6 sm:p-10 bg-[#97C974] dark:bg-[#253B25] flex flex-col gap-4 sm:grid sm:grid-cols-[1fr_100px] sm:gap-x-6 lg:grid-cols-[616px_100px] sm:gap-y-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.15)] overflow-x-clip'>
      {/* Role + details (Figma "Role + Details": gap 8) */}
      <div className='flex flex-col gap-2 min-w-0'>
        <h2
          className={`${offbit.className} font-bold text-[20px] leading-[20px] tracking-[-0.02em] text-[#1B2B1E] dark:text-[#EAF2E4]`}
        >
          {job.title}
        </h2>

        {/* Meta data: type · location · tenure · remuneration */}
        <div className='flex gap-2 flex-wrap font-geist-sans text-[14px] leading-[14px] text-[#577F29] dark:text-[#A8C686]'>
          <span>{job.type}</span>
          <span className='font-geist-mono text-[#6C6C6C]'>·</span>
          <span>{job.location}</span>
          {job.tenure && (
            <>
              <span className='font-geist-mono text-[#6C6C6C]'>·</span>
              <span>{job.tenure}</span>
            </>
          )}
          {job.remuneration && (
            <>
              <span className='font-geist-mono text-[#6C6C6C]'>·</span>
              <span>{job.remuneration}</span>
            </>
          )}
        </div>
      </div>

      {/* Button secondary: 100x38 black, Geist Mono 500/14 */}
      <a
        href={getGmailComposeUrl(job)}
        target='_blank'
        rel='noopener noreferrer'
        aria-label={`Apply for ${job.title} via Gmail`}
        className='justify-self-start w-[100px] h-[38px] inline-flex items-center justify-center bg-black text-white font-geist-mono font-medium text-[14px] leading-[14px] select-none cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_5px_0_rgba(0,0,0,0.35)] active:translate-y-0.5 active:shadow-[0_2px_0_rgba(0,0,0,0.35)] hover:opacity-95'
      >
        Apply
      </a>

      <div className='sm:col-span-2 lg:col-span-1 flex flex-col gap-3'>
        <p className='font-geist-sans text-[15px] leading-[18px] lg:text-[20px] lg:leading-[24px] tracking-[-0.04em] text-[#40543F] dark:text-[#9BAE95]'>
          {job.description}
        </p>

        {(job.workStyle || job.perks) && (
          <div className='flex flex-col gap-1 font-geist-sans text-[14px] leading-[20px] text-[#577F29] dark:text-[#A8C686]'>
            {job.workStyle && (
              <p>
                <span className='font-medium text-[#1B2B1E] dark:text-[#EAF2E4]'>
                  Work:
                </span>{' '}
                {job.workStyle}
              </p>
            )}
            {job.perks && (
              <p>
                <span className='font-medium text-[#1B2B1E] dark:text-[#EAF2E4]'>
                  Perks:
                </span>{' '}
                {job.perks}
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Careers() {
  return (
    <div className='min-h-screen flex flex-col bg-[#E9F5E0] dark:bg-[#102112]'>
      <AppNavbar />

      <main className='flex-1 flex flex-col items-center gap-10 px-5 pt-[75px] pb-[120px] lg:pt-[140px]'>
        {/* Header text: serif over dot wordmark, Figma gap -8 */}
        <header className='flex flex-col items-center text-center w-full max-w-[1030px]'>
          <span
            className={`${sourceSerif.className} text-[64px] lg:text-[80px] leading-none tracking-[-0.04em] text-black dark:text-[#EAF2E4]`}
          >
            Careers at
          </span>
          <span
            className={`${offbitDot.className} -mt-2 text-[96px] lg:text-[128px] leading-[1.27] tracking-[-0.01em] uppercase text-black dark:text-[#EAF2E4] select-none`}
          >
            EcoBug
          </span>
        </header>

        {/* Job listings: 820w, gap 16 */}
        <section
          aria-label='Open roles'
          className='w-full max-w-[820px] flex flex-col gap-4'
        >
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </section>
      </main>

      <AppFooter />
    </div>
  )
}