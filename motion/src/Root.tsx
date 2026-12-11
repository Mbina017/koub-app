import {Composition} from 'remotion';
import {HowToOrder, HOW_TO_ORDER} from './compositions/HowToOrder';
import {FPS, SIZES} from './brand/tokens';

// Every KOUB video is listed here. Add new ones under src/compositions/<Name>/.
export const RemotionRoot = () => (
  <>
    <Composition
      id="HowToOrder"
      component={HowToOrder}
      durationInFrames={Math.round(HOW_TO_ORDER.total * FPS)}
      fps={FPS}
      width={SIZES.reel.width}
      height={SIZES.reel.height}
    />
  </>
);
