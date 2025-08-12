const Title = ({color, title}) => {
  const colorObj = {
    white:"text-white",
    blue:"text-blue-500"
  }
  
  return ( 
    <h1 className={`text-2xl font-semibold ${colorObj[color]} lg:text-5xl`}>{title}</h1>
   );
}
 
export default Title;