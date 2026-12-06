// Card with Card number

import CardBody from './CardBody';
import { CardWithCardNumberProps } from './cards.types';

// TODO: try to handle the unsecured card number to be displayed for every 4 digits
const CardWithCardNumber: React.FC<CardWithCardNumberProps> = ({
  cardNumber,
  expiryDate,
  secured = true,
  ...props
}) => {
  const formatCardNumber = (cardNumber?: string) => {
    const format = cardNumber?.match(/.{1,4}/g);
    return format as Array<string>;
  };
  const getLastFourDigits = (str: string | undefined) => {
    return str?.slice(str.length - 4);
  };

  const cardNumberList = formatCardNumber(cardNumber);

  return (
    <CardBody {...props}>
      <div className="px-8 text-soft-white ">
        <div className=" relative ">
          <div className="mb-1">
            <p className="text-center text-2xl leading-[35px] tracking-[10px]">
              {props.CardNumberHidden ? '****' : cardNumberList[0]}
            </p>
          </div>

          <img
            src="/assets/icons/line-vector.svg"
            className="absolute top-3 right-1 w-full"
            alt=""
          />
        </div>

        <div className=" relative">
          <div className="mb-1">
            <p className="text-center text-2xl leading-[35px] tracking-[10px]">
              {props.CardNumberHidden ? '****' : cardNumberList[1]}
            </p>
          </div>

          <img
            src="/assets/icons/line-vector.svg"
            className="absolute top-3 right-1 w-full"
            alt=""
          />
        </div>

        <div className=" relative">
          <div className="mb-1">
            <p className="text-center text-2xl leading-[35px] tracking-[10px]">
              {props.CardNumberHidden ? '****' : cardNumberList[2]}
            </p>
          </div>

          <img
            src="/assets/icons/line-vector.svg"
            className="absolute top-3 right-1 w-full"
            alt=""
          />
        </div>
        <div className=" relative">
          <div className="mb-1">
            <p className="text-center text-2xl leading-[30px] tracking-[10px]">
              {getLastFourDigits(cardNumber)}
            </p>
          </div>

          <img
            src="/assets/icons/line-vector.svg"
            className="absolute top-3 right-1 hidden w-full"
            alt=""
          />
        </div>
      </div>

      <div className="flex items-center justify-between px-2 pl-0 pt-[5px] text-[12px] text-soft-white ">
        {/* <div className="flex flex-col items-center">
          <p>Expires on </p>
          <p>{props.expiry}</p>
        </div> */}
        <div className="flex flex-col items-center">
          <p>CVV </p>
          <p>{props.CardNumberHidden ? '***' : props.cvv}</p>
        </div>
      </div>
    </CardBody>
  );
};

export default CardWithCardNumber;
