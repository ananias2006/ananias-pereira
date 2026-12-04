import contactHappyDogImg from './images/contact_happy_dog_1796394767481.jpg';
import serviceAdestramentoImg from './images/service_adestramento_1796394766298.jpg';
import serviceBanhoTosaImg from './images/service_banho_tosa_1796394766123.jpg';
import serviceDaycareSocialImg from './images/service_daycare_social_1796394765166.jpg';
import serviceHospedagemSuiteImg from './images/service_hospedagem_suite_1796394764620.jpg';
import spaceCatLoungeImg from './images/space_cat_lounge_1796394766833.jpg';

const publicAsset = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
};

export const MEDIA_ASSETS = {
  heroVideo: publicAsset('assets/aistudio/Animals_moving_with_calm_express__e45d4609_23508088.mp4'),
  brandLogo: publicAsset('assets/aistudio/791296399_18085140902403563_2423949207702572605_n_6da91ed2.jpg'),
  poolVideo: publicAsset(
    'assets/aistudio/SaveClip.App_AQPOAlre7uAwv9LSUN8cohOLsPqQrk1R7WfLl783GOGnoGcVqgU1MxBh1yMkZSw3wSF3cBweS5GTAzGaEoqaobRA3AYc8eAH07aURbg_48906469.mp4'
  ),
  realCaretakerGroup: publicAsset(
    'assets/aistudio/SaveClip.App_652794811_18074397371449343_989744207657137971_n_dd835a91.jpg'
  ),
  realBorderCollieKiss: publicAsset(
    'assets/aistudio/SaveClip.App_655230796_18068981279278292_8557381919132687942_n_3091d3e3.jpg'
  ),
  aboutOwnerCat: publicAsset(
    'assets/aistudio/ANWiy9RPkBiLWd4Yf2FCRABWS4I1vbq8yEdLtrzdwelA7b6Jerzoskd23fzc3j5XDmOfuJdjDbIMVljzcUAKXqubV59VsueIT9kYqY1WTA3vGS47TuzgjsAlczLdSJzz8z-TCXrUVYt6cjU6WfD1w1054-h1492-k-no_b4856b39.jpg'
  ),
  esteticaDog: publicAsset(
    'assets/aistudio/SaveClip.App_788906268_18083855660403563_6631334730156946809_n_1642fe89.jpg'
  ),
  contactHappyDog: contactHappyDogImg,
  serviceAdestramento: serviceAdestramentoImg,
  serviceBanhoTosa: serviceBanhoTosaImg,
  serviceDaycareSocial: serviceDaycareSocialImg,
  serviceHospedagemSuite: serviceHospedagemSuiteImg,
  spaceCatLounge: spaceCatLoungeImg,
};
