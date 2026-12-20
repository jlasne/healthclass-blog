// The free tools, by the id a page names in its front matter (`tool: leak-type-quiz`). Each tool gets the links it
// needs from the live pages, so a result never points to a page that is not out yet.
import { getArticle } from '@/lib/articles';
import { resolve } from '@/lib/resources';
import { LeakQuiz } from './LeakQuiz';
import { KegelTimer } from './KegelTimer';
import { KegelPlan } from './KegelPlan';
import { FiberCalc } from './FiberCalc';
import { ExerciseSheet } from './ExerciseSheet';
import { BladderDiary } from './BladderDiary';
import { OabQuiz } from './OabQuiz';
import { UrgeTimer } from './UrgeTimer';
import { BladderSchedule } from './BladderSchedule';
import { PostpartumWeeks } from './PostpartumWeeks';
import { ProgramQuiz } from './ProgramQuiz';
import { TwelveWeekPlan } from './TwelveWeekPlan';
import { RunReadyCheck } from './RunReadyCheck';

const page = (ref: string, fallback: string) => resolve(ref)?.path ?? fallback;
const letter = (slug: string) => (getArticle(slug) ? `/letters/${slug}` : undefined);

export function Tool({ id }: { id: string }) {
  if (id === 'leak-type-quiz') {
    return (
      <LeakQuiz
        links={{
          leaks: page('classes/bladder-leaks', '/resources/classes'),
          basics: page('classes/pelvic-floor-101', '/resources/classes'),
          sneeze: resolve('made-for-you/leak-when-you-sneeze')?.path,
          knack: letter('the-knack-squeeze-before-you-sneeze'),
        }}
      />
    );
  }
  if (id === 'which-pelvic-floor-program-quiz') {
    return (
      <ProgramQuiz
        links={{
          leaks: page('classes/bladder-leaks', '/resources/classes'),
          basics: page('classes/pelvic-floor-101', '/resources/classes'),
          diary: resolve('tools/bladder-diary')?.path,
          knack: letter('the-knack-squeeze-before-you-sneeze'),
          leakQuiz: resolve('tools/leak-type-quiz')?.path,
          schedule: resolve('tools/bladder-training-schedule')?.path,
          urgeTimer: resolve('tools/urge-wave-timer')?.path,
          postpartum: resolve('made-for-you/postpartum')?.path,
          menopause: resolve('made-for-you/menopause')?.path,
          desk: resolve('made-for-you/desk-workers')?.path,
          lift: resolve('made-for-you/leak-when-you-lift')?.path,
          plan: resolve('tools/kegel-plan-by-age')?.path,
          pregnancy: letter('pelvic-floor-exercises-pregnancy'),
          weeks: resolve('tools/weeks-postpartum-calculator')?.path,
        }}
      />
    );
  }
  if (id === 'return-to-running-postpartum-test') {
    return (
      <RunReadyCheck
        links={{
          basics: page('classes/pelvic-floor-101', '/resources/classes'),
          runners: resolve('made-for-you/postpartum-runners')?.path,
          leakRun: resolve('made-for-you/leak-when-you-run')?.path,
          weeks: resolve('tools/weeks-postpartum-calculator')?.path,
          postpartum: resolve('made-for-you/postpartum')?.path,
          knack: resolve('kegel-exercises/the-knack')?.path,
          kegels: letter('how-to-do-kegels-correctly'),
        }}
      />
    );
  }
  if (id === 'kegel-timer') {
    return <KegelTimer links={{ classes: page('classes/pelvic-floor-101', '/resources/classes'), letter: letter('how-to-do-kegels-correctly') }} />;
  }
  if (id === 'kegel-plan-by-age') {
    return (
      <KegelPlan
        links={{
          classes: page('classes/pelvic-floor-101', '/resources/classes'),
          timer: resolve('tools/kegel-timer')?.path,
          slow: resolve('classes/slow-holds')?.path,
          flicks: resolve('classes/quick-flicks')?.path,
          letter: letter('how-to-do-kegels-correctly'),
        }}
      />
    );
  }
  if (id === 'fiber-calculator') {
    return <FiberCalc links={{ guide: '/dana-kivlin/fiber', classes: page('classes/pelvic-floor-101', '/resources/classes') }} />;
  }
  if (id === 'exercise-sheet') return <ExerciseSheet />;
  if (id === '12-week-pelvic-floor-plan') return <TwelveWeekPlan links={{ timer: resolve('tools/kegel-timer')?.path }} />;
  if (id === 'bladder-diary') return <BladderDiary />;
  if (id === 'weeks-postpartum-calculator') {
    return <PostpartumWeeks links={{ classes: page('classes/pelvic-floor-101', '/resources/classes'), letter: letter('pelvic-floor-exercises-pregnancy'), plan: resolve('tools/kegel-plan-by-age')?.path }} />;
  }
  if (id === 'bladder-training-schedule') {
    return <BladderSchedule links={{ urge: resolve('tools/urge-wave-timer')?.path, diary: resolve('tools/bladder-diary')?.path, leaks: page('classes/bladder-leaks', '/resources/classes') }} />;
  }
  if (id === 'urge-wave-timer') {
    return <UrgeTimer links={{ diary: resolve('tools/bladder-diary')?.path, leaks: page('classes/bladder-leaks', '/resources/classes'), oab: resolve('tools/overactive-bladder-quiz')?.path }} />;
  }
  if (id === 'overactive-bladder-quiz') {
    return <OabQuiz links={{ diary: resolve('tools/bladder-diary')?.path, leaks: page('classes/bladder-leaks', '/resources/classes'), quiz: resolve('tools/leak-type-quiz')?.path }} />;
  }
  return null;
}
