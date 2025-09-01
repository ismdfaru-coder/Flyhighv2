export type Flight = {
  id: string;
  airline: string;
  airlineLogoUrl: string;
  from: {
    code: string;
    time: string;
    airport: string;
  };
  to: {
    code: string;
    time: string;
    airport: string;
  };
  duration: string;
  price: number;
  stops: number;
};
