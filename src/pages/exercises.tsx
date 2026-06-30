import ExercisePage from "../components/ExercisePage";
import ResultPage from "../components/ResultPage";
import { EXERCISES, getTrackExercises } from "../lib/data";

const T1 = getTrackExercises(1);
const T2 = getTrackExercises(2);
const T3 = getTrackExercises(3);

// ---- TRACK 1 ----
export function Exercise1() {
  return <ExercisePage config={EXERCISES[0]} nextPath="/Exercise2" />;
}
export function Exercise2() {
  return <ExercisePage config={EXERCISES[1]} nextPath="/Exercise3" />;
}
export function Exercise3() {
  return <ExercisePage config={EXERCISES[2]} nextPath="/Exercise4" />;
}
export function Exercise4() {
  return <ExercisePage config={EXERCISES[3]} nextPath="/ExerciseResult" />;
}
export function ExerciseResult() {
  return (
    <ResultPage
      configs={T1}
      trackTitle="מנהיגות רואה"
      nextPath="/Submit"
      nextLabel="כל 4 התמונות והתובנות שלך במייל אחד מסודר ויפה →"
    />
  );
}

// ---- TRACK 2 ----
export function Track2Exercise1() {
  return <ExercisePage config={EXERCISES[4]} nextPath="/Track2Exercise2" />;
}
export function Track2Exercise2() {
  return <ExercisePage config={EXERCISES[5]} nextPath="/Track2Exercise3" />;
}
export function Track2Exercise3() {
  return <ExercisePage config={EXERCISES[6]} nextPath="/Track2Exercise4" />;
}
export function Track2Exercise4() {
  return <ExercisePage config={EXERCISES[7]} nextPath="/Track2Result" />;
}
export function Track2Result() {
  return (
    <ResultPage
      configs={T2}
      trackTitle="מנהיגות פועלת"
      nextPath="/Submit"
      nextLabel="כל 4 האלמנטים, התמונות והתובנות שלך במייל אחד מסודר ויפה →"
    />
  );
}
export function Track2Summary() {
  return (
    <ResultPage
      configs={T2}
      trackTitle="סיכום – מנהיגות פועלת"
      nextPath="/Submit"
      nextLabel="שלח את כל התובנות שלך במייל →"
    />
  );
}

// ---- TRACK 3 ----
export function Track3Exercise1() {
  return <ExercisePage config={EXERCISES[8]} nextPath="/Track3Exercise2" />;
}
export function Track3Exercise2() {
  return <ExercisePage config={EXERCISES[9]} nextPath="/Track3Exercise3" />;
}
export function Track3Exercise3() {
  return <ExercisePage config={EXERCISES[10]} nextPath="/Track3Exercise4" />;
}
export function Track3Exercise4() {
  return <ExercisePage config={EXERCISES[11]} nextPath="/Track3Result" />;
}
export function Track3Result() {
  return (
    <ResultPage
      configs={T3}
      trackTitle="מנהיגות יוצרת"
      nextPath="/Submit"
      nextLabel="שלח את כל התובנות שלך במייל →"
    />
  );
}
export function Track3Summary() {
  return (
    <ResultPage
      configs={T3}
      trackTitle="סיכום – מנהיגות יוצרת"
      nextPath="/Submit"
      nextLabel="שלח את כל התובנות שלך במייל →"
    />
  );
}
