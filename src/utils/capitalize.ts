export const capitalizeFirstLetter = (str: string) => {
  if (!str) return "";
  const splittedWord = str.split(" ")
  const result = splittedWord?.map((word)=>word ? word[0].toUpperCase()+word.slice(1):"")
  return result.join(" ")
};