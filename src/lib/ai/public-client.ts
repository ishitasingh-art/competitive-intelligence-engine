import { InputError } from './input';
const unavailable = () =>
  new InputError(
    'Live AI is unavailable in the public portfolio. Use the free local simulation. No backend request was made.',
  );
export const fetchBackendStatus: typeof import('./live').fetchBackendStatus = async () => {
  throw unavailable();
};
export const runRemoteAnalysis: typeof import('./live').runRemoteAnalysis = async () => {
  throw unavailable();
};
