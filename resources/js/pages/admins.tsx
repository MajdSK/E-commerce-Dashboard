import { useEffect, useState } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardAction,
} from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { useLanguage } from '../context/language-context'
import { Paginate } from '../../components/pagination'
import { dataAPI } from '../App'
import { Input } from '../../components/ui/input'
import { Search } from 'lucide-react'

export default function AdminPaging() {
  const { makelanguage, language, setlanguage } = useLanguage() as unknown as {
    makelanguage: () => void;
    language: string;
    setlanguage: (value: string | ((prev: string) => string)) => void;
  };

  interface AdminData {
    id: number
    name: string
    email: string
    role: string
  }

  const [page, setPage] = useState<number>(1)
  const [admins, setAdmin] = useState<AdminData[]>([])
  const [maxNoOfPages, setMaxPagesNo] = useState<number>(1)
  const [refreshFlag, setRefreshFlag] = useState<number>(0)
  const [FetchingError, setFetchingError] = useState<string | null>(null)
  const [search , setSearch] = useState<string>('');

  const handleSearchingTextChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
    setSearch(e.currentTarget.value)
  }
  useEffect(()=>{
    setPage(1);
  },[search]);

  useEffect(() => {
    const theAdmin = async () => {
      try {
        const response = await dataAPI.get('', { params: { limit: 50, page, search } })
        setAdmin(JSON.parse(response?.data))
        setFetchingError(null)
      } catch (err: any) {
        console.error(err?.response?.data?.message)
        setFetchingError(err?.response?.data?.message || (language === 'english' ? 'Failed to load admin.' : 'فشل تحميل المشرفين.'))
      }
    }
    theAdmin()
  }, [page, search, refreshFlag])

  useEffect(() => {
    const refreshPagesNumber = async () => {
      try {
        const response = await dataAPI.get('')
        setMaxPagesNo(JSON.parse(response.data))
      } catch (err: any) {
        console.error(err?.response?.data?.message)
      }
    }
    refreshPagesNumber()
  }, [refreshFlag])

  const removeAdmin = async (id: number) => {
    try {
      await dataAPI.patch('', { id, role: 'user' })
      alert(language === 'english' ? 'Admin role updated.' : 'تم تحديث دور المشرف.');
      setRefreshFlag(refreshFlag+1);
    } catch (err: any) {
      console.error(err?.response?.data?.message || (language === 'english' ? 'Error updating role.' : 'خطأ في تحديث الدور.'))
    }
  }

  return (
    <>
      <Card className='mb-4 grid grid-cols-2'>
        <CardHeader>
            <CardTitle>{language === 'english' ? 'Admins' : 'المشرفين'}</CardTitle>
            <CardDescription>
              {language === 'english'
                ? 'These are the Admin of your application with all the details'
                : 'هؤلاء هم مشرفو تطبيقك مع التفاصيل المتعلقة بهم'}
            </CardDescription>
        </CardHeader>
        <div className={`w-[20%] ${!(language === 'english' ) ? 'mr-auto ml-3' : 'ml-auto mr-3'} flex flex-nowrap justify-start items-center`}>
          <Search />
          <Input onChange={handleSearchingTextChange} placeholder={language==='english'? 'Search...':'بحث...'} >
          </Input>
        </div>
      </Card>

      {FetchingError ? (
        <div className='mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
          {(language === 'english' ? 'Failed to load admins.' : 'فشل تحميل المشرفين.')}
        </div>
      ) : null}

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {admins.map((admin) => (
          <Card key={admin.id}>
            <CardHeader>
              <CardTitle>{admin.name}</CardTitle>
              <CardDescription>{admin.email}</CardDescription>
            </CardHeader>
            <CardContent className='space-y-2'>
              <p>
                {language === 'english' ? 'Role:' : 'الدور:'}{' '}
                <span className='text-primary'>{admin.role}</span>
              </p>
            </CardContent>
            <CardAction className='flex flex-wrap gap-2'>
                <Button variant={'destructive'} type='button' onClick={() => removeAdmin(admin.id)}>
                  {language === 'english' ? 'Delete admin' : 'ازالة مسؤول'}
                </Button>
            </CardAction>
          </Card>
        ))}
      </div>

      {!FetchingError?<Paginate page={page} maxPages={maxNoOfPages} setPage={setPage} />:null}
    </>
  )
}
