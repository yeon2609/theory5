import Button from "../atom/Button";
import Service from "../atom/Service";
import SubTitle from "../atom/SubTitle";
import Title from "../atom/Title";
import { Shield, Clock, Phone } from 'lucide-react';

const Total = () => {
  return ( 
    <>
    <Title color={'white'} title={'전문 에어컨 세탁기 세척 서비스'}/>
    <Title color={'blue'} title={'깨끗하고 건강하게'}/>
    <SubTitle subTitle={'전문가의 세척'}/>
    <SubTitle subTitle={'공간이 새로워집니다.'}/>
    <div className="flex justify-center items-center gap-8">
    <Service icon={<Shield color="blue"/>} info={'100% 친환경 세제'}/>
    <Service icon={<Clock color="blue"/>} info={'예약 시간 조율 가능'}/>
    <Service icon={<Phone color="blue"/>} info={'무료 상담'}/>
    <Service icon={<Shield color="blue"/>} info={'무상 AS 2개월'}/>
    </div>
    <Button content={'지금 예약하기'}/>
    </>
   );
}
 
export default Total;