const Service = ({icon, info}) => {
  return ( 
    <div className="flex gap-1 items-center">
      <span>{icon}</span>
      <span>{info}</span>
    </div>
   );
}
 
export default Service;