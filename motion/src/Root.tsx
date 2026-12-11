import {Composition} from 'remotion';
import {HowToOrder, REAL_LENGTH} from './compositions/HowToOrder';
import {FPS, SIZES} from './brand/tokens';

// Every KOUB video is listed here. Add new ones under src/compositions/<Name>/.
export const RemotionRoot = () => (
  <>
    <Composition
      id="HowToOrder"
      component={HowToOrder}
      durationInFrames={Math.round(REAL_LENGTH * FPS)}
      fps={FPS}
      width={SIZES.reel.width}
      height={SIZES.reel.height}
    />
  </>
);
