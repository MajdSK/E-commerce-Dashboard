
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from '../../components/ui/card'
import { useLanguage } from '../context/language-context';
import { Paginate } from '../../components/pagination';
import { useState, useEffect } from 'react';
import { dataAPI } from '../App';

export function Sales() {
  interface salesData{
  User: {
    id: number
    name: string
    email: string
    wallet: number
    email_verified_at: string
    created_at: string
    updated_at: string
  }
  Seller: {
    id: number
    name: string
    email: string
    wallet: number
    email_verified_at: string
    created_at: string
    updated_at: string
  }
  TransactionID: number
  Value: number
  date: string
  }
  const [sales, setSales] = useState<salesData[]>([]);
  const [page, setPage] = useState<number>(1);
  const [maxNoOfPages, setMaxPagesNo] = useState<number>(1);
  const [FetchingError, setFetchingError] = useState<string | null>(null)
  const {makelanguage, language, setlanguage} = useLanguage() as unknown as {
    makelanguage: () => void;
    language: string ;
    setlanguage: (value: string | ((prev: string) => string)) => void;
  };
useEffect(() => {
    const theSales = async () => {
      try {
        const response = await dataAPI.get('', { params: { limit: 50, page } });
        setSales(JSON.parse(response?.data));
        setFetchingError(null)
      } catch (err: any) {
        console.error(err?.response?.data?.message)
        setFetchingError(err?.response?.data?.message || 'aa')
      }
    };
    theSales();
  }, [page]);
  return (
    <>
      <Card className='mb-4'>
        <CardHeader>
          <CardTitle>{language === 'english' ? 'Sales:' : 'المبيعات:'}</CardTitle>
          <CardDescription>{language === 'english' ? 'These are the sales records for your application' : 'هذه هي سجلات المبيعات لتطبيقك'}</CardDescription>
        </CardHeader>
      </Card>

    {FetchingError ? (
        <div className='mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
          {(language === 'english' ? 'Failed to load sales logs.' : 'فشل تحميل سجل المبيعات.')}
        </div>
      ) : null}

      <div>
        {sales.map((sale, index) => {return(
          <Card key={index} className="mb-4">
            <div onClick={()=>{document.getElementById(`sales-user-${sale.User.id}`)?.classList.replace('flex', 'hidden')}} id={`sales-user-${sale.User.id}`} className='hidden w-full h-full justify-center items-center p-0 m-0 absolute top-0 left-0 right-0 backdrop-blur-2xl'>
              <Card key={sale.User.id}>
          <CardHeader>
            <CardTitle>{sale.User.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p><span className="text-primary">{sale.User.email}</span></p>
            <p>{language === 'english' ? 'Balance:' : 'الرصيد:'} <span className="text-primary">${sale.User.wallet}</span></p>
            <p>{language === 'english' ? 'Email verified at:' : 'تم التحقق من البريد الإلكتروني في:'} <span className="text-primary">{sale.User.email_verified_at}</span></p>
            <p>{language === 'english' ? 'Signed up at:' : "سجل الحساب في التطبيق لاول مرة في:"} <span className="text-primary">{sale.User.created_at}</span></p>
            <p>{language === 'english' ? 'Last updated at:' : "آخر تحديث للمستخدم في:"} <span className="text-primary">{sale.User.updated_at}</span></p>
          </CardContent>
        </Card>
            </div>
            <div onClick={()=>{document.getElementById(`sales-seller-${sale.Seller.id}`)?.classList.replace('flex', 'hidden')}} id={`sales-seller-${sale.Seller.id}`} className='hidden w-full h-full justify-center items-center p-0 m-0 absolute top-0 left-0 right-0 backdrop-blur-2xl'>
              <Card key={sale.Seller.id}>
          <CardHeader>
            <CardTitle>{sale.Seller.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p><span className="text-primary">{sale.Seller.email}</span></p>
            <p>{language === 'english' ? 'Balance:' : 'الرصيد:'} <span className="text-primary">${sale.Seller.wallet}</span></p>
            <p>{language === 'english' ? 'Email verified at:' : 'تم التحقق من البريد الإلكتروني في:'} <span className="text-primary">{sale.Seller.email_verified_at}</span></p>
            <p>{language === 'english' ? 'Signed up at:' : "سجل الحساب في التطبيق لاول مرة في:"} <span className="text-primary">{sale.Seller.created_at}</span></p>
            <p>{language === 'english' ? 'Last updated at:' : "آخر تحديث للمستخدم في:"} <span className="text-primary">{sale.Seller.updated_at}</span></p>
          </CardContent>
        </Card>
            </div>
            <CardContent>
              <p className='cursor-pointer' onClick={()=>{document.getElementById(`sales-user-${sale.User.id}`)?.classList.replace('hidden', 'flex')}}>
                {language === 'english' ? 'User:' : 'المستخدم:'} <span className="text-primary">{sale.User.name}</span>
              </p>
              <p className='cursor-pointer' onClick={()=>{document.getElementById(`sales-seller-${sale.Seller.id}`)?.classList.replace('hidden', 'flex')}}>
                {language === 'english' ? 'Seller:' : 'البائع:'} <span className="text-primary">{sale.Seller.name}</span>
              </p>
              <p>{language === 'english' ? 'Transaction ID:' : 'معرف المعاملة:'} <span className="text-primary">{sale.TransactionID}</span></p>
              <p>{language === 'english' ? 'Value:' : 'القيمة:'} <span className="text-primary">{sale.Value}</span></p>
              <p>{language === 'english' ? 'Date:' : 'التاريخ:'} <span className="text-primary">{sale.date}</span></p>
            </CardContent>
          </Card>
        )})}
      </div>
      {!FetchingError? <Paginate page={page} maxPages={maxNoOfPages} setPage={setPage} />:null}
    </>
  );
}