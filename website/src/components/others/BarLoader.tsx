import { motion, type Transition } from 'framer-motion';

const variants = [
  {
    left:  ['-35%', '100%', '100%'],
    right: ['100%', '-90%', '-90%'],
    transition: {
      duration: 2.1,
      ease: [0.65, 0.815, 0.735, 0.395],
      repeat: Infinity,
      repeatType: 'loop',
    } satisfies Transition,
  },
  {
    left:  ['-200%', '107%', '107%'],
    right: [ '100%',  '-8%',  '-8%'],
    transition: {
      delay: 1.15,
      duration: 2.1,
      ease: [0.165, 0.84, 0.44, 1],
      repeat: Infinity,
      repeatType: 'loop',
    } satisfies Transition,
  },
];

export const BarLoader = ({
  loading = true,
  speed = 1,
  height = 4,
  width = 120,
}: BarLoader.Props) => {
  if (!loading) return null;
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-background">
      <span
        className="relative overflow-hidden bg-gray-800 inline-block"
        style={{
          width,
          height,
        }}
      >
        {[0, 1].map(i => (
          <motion.div
            className="absolute bg-gray-50"
            key={i}
            initial={{ left: variants[i].left[0], right: variants[i].right[0] }}
            animate={{ left: variants[i].left,    right: variants[i].right    }}
            transition={{
              ...variants[i].transition,
              duration: variants[i].transition.duration / speed,
              delay: i === 1 ? (variants[i].transition.delay as number) / speed : 0
            }}
            style={{
              height,
              willChange: 'left, right',
            }}
          />
        ))}
      </span>
    </div>
  );
}

export namespace BarLoader {

  export interface Props {
    loading?: boolean;
    color?: string;
    speed?: number;
    height?: number;
    width?: number;
  }

}