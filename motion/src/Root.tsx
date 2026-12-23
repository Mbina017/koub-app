import {Composition} from 'remotion';
import {HowToOrder, REAL_LENGTH} from './compositions/HowToOrder';
import {MenuOrder, MENU_ORDER} from './compositions/MenuOrder';
import {Opening, openingFrames} from './compositions/Opening';
import {PosterStill} from './compositions/Opening/PosterStill';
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
    <Composition
      id="MenuOrder"
      component={MenuOrder}
      durationInFrames={Math.round(MENU_ORDER.total * FPS)}
      fps={FPS}
      width={SIZES.reel.width}
      height={SIZES.reel.height}
    />
    <Composition id="Opening" component={Opening} defaultProps={{cut: 'motion' as const}}
      durationInFrames={openingFrames('motion')} fps={FPS} width={SIZES.reel.width} height={SIZES.reel.height} />
    <Composition id="OpeningAI" component={Opening} defaultProps={{cut: 'ai' as const}}
      durationInFrames={openingFrames('ai')} fps={FPS} width={SIZES.reel.width} height={SIZES.reel.height} />
    <Composition id="OpeningPoster" component={PosterStill} durationInFrames={1} fps={FPS} width={2480} height={3508} />
  </>
);
