/**
 * What has my attention, as of `updated`. Each item restates something on
 * record: the meter OCR as TRUTH states it, the rest from GitHub.
 */
export const NOW = {
  updated: '2026-12-22',
  items: [
    {
      label: 'Building',
      text: 'Running the meter-reading OCR for two state electricity utilities at Sujanix, with a benchmark gate on every release.',
    },
    {
      label: 'Maintaining',
      text: 'Lannotex, which reached 1.0.0 on 8 December. On 22 December it merged its first contribution from someone else: lannotex validate, a headless check that reports errors and, with --strict, fails on warnings too.',
    },
    {
      label: 'Testing',
      text: 'Five small tools, begun on 19 December: vision-inference-regression, llm-quantization-quality, image-tools-for-coding-agents, local-coding-agent-diagnostics and vlm-object-detection-benchmark. All are pre-release and tested on synthetic data only; none has a measured result yet.',
    },
    {
      label: 'Looking for',
      text: 'Research collaborators, open-source contributors, and carefully scoped studio projects.',
    },
  ],
} as const
