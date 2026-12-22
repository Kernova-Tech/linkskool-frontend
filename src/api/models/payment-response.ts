export interface PaymentResponse {
  /** 'enrolled': only free courses were picked, so they are enrolled with nothing to pay. */
  status: 'failed' | 'pending' | 'blocked' | 'enrolled';
  message: string;
  paymentUrl: string;
  reference: string;
}
