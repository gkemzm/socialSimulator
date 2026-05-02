export const getFontFamily = (baseFont = 'Inter', weight) => {
  switch (weight) {
    case 100:
      return `${baseFont}18pt-Thin`;
    case 200:
      return `${baseFont}18pt-ExtraLight`;
    case 300:
      return `${baseFont}18pt-Light`;
    case 400:
      return `${baseFont}18pt-Regular`;
    case 500:
      return `${baseFont}18pt-Medium`;
    case 600:
      return `${baseFont}18pt-SemiBold`;
    case 700:
      return `${baseFont}18pt-Bold`;
    case 800:
      return `${baseFont}18pt-ExtraBold`;
    case 900:
      return `${baseFont}18pt-Black`;
    default:
      return `${baseFont}18pt-Regular`;
  }
};
