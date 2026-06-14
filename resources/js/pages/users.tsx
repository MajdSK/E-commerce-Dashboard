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
import { Search } from 'lucide-react';

export default function UsersPaging() {
  const { makelanguage, language, setlanguage } = useLanguage() as unknown as {
    makelanguage: () => void;
    language: string;
    setlanguage: (value: string | ((prev: string) => string)) => void;
  };

  interface UsersData {
    id: number
    name: string
    email: string
    wallet: number
    role: string
    email_verified_at: string
  }

  const [page, setPage] = useState<number>(1)
  const [users, setUsers] = useState<UsersData[]>([])
  const [maxNoOfPages, setMaxPagesNo] = useState<number>(10)
  const [refreshFlag, setRefreshFlag] = useState<number>(0)
  const [FetchingError, setFetchingError] = useState<string | null>(null)
  const [search , setSearch] = useState<string|null>(null);

  useEffect(() => {
    const theUsers = async () => {
      try {
        const response = await dataAPI.get('', { params: { limit: 50, page, search } })
        setUsers(JSON.parse(response?.data))
        setFetchingError(null)
      } catch (err: any) {
        console.error(err?.response?.data?.message)
        setFetchingError(err?.response?.data?.message || (language === 'english' ? 'Failed to load users.' : 'فشل تحميل المستخدمين.'))
      }
    }
    theUsers()
  }, [page, search, refreshFlag]);
  const handleSearchingTextChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
    setSearch(e.currentTarget.value)
  }
  useEffect(()=>{
    setPage(1);
  },[search]);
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

  const DeleteUser = async (id: number) => {
    try {
      await dataAPI.delete('', { params: { id } })
      alert(language === 'english' ? 'User deleted successfully.' : 'تم حذف المستخدم بنجاح.');
      setRefreshFlag(refreshFlag+1)
    } catch (err: any) {
      alert(err?.response?.data?.message || (language === 'english' ? 'Error deleting user.' : 'خطأ في حذف المستخدم.'))
    }
  }

  const makeAdmin = async (id: number) => {
    try {
      await dataAPI.patch('', { id, role: 'admin' })
      alert(language === 'english' ? 'User role updated.' : 'تم تحديث دور المستخدم.');
      setRefreshFlag(refreshFlag+1);
    } catch (err: any) {
      alert(err?.response?.data?.message || (language === 'english' ? 'Error updating role.' : 'خطأ في تحديث الدور.'))
    }
  }
  return (
    <>
      <Card className='mb-4 grid grid-cols-2'>
        <CardHeader>
            <CardTitle>{language === 'english' ? 'Users' : 'المستخدمين'}</CardTitle>
            <CardDescription>
              {language === 'english'
                ? 'These are the users of your application with all the details'
                : 'هؤلاء هم مستخدمو تطبيقك مع التفاصيل المتعلقة بهم'}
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
          {(language === 'english' ? 'Failed to load users.' : 'فشل تحميل المستخدمين.')}
        </div>
      ) : null}

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {users.map((user) => (
          <Card key={user.id}>
            <CardHeader>
              <CardTitle>{user.name}</CardTitle>
              <CardDescription>{user.email}</CardDescription>
            </CardHeader>
            <CardContent className='space-y-2'>
              <p>
                {language === 'english' ? 'Wallet:' : 'الرصيد:'}{' '}
                <span className='text-primary'>${user.wallet}</span>
              </p>
              <p>
                {language === 'english' ? 'Role:' : 'الدور:'}{' '}
                <span className='text-primary'>{user.role}</span>
              </p>
              <p>
                {language === 'english' ? 'Email verified at:' : 'تم التحقق من البريد الإلكتروني في:'}{' '}
                <span className='text-primary'>{user.email_verified_at}</span>
              </p>
            </CardContent>
            <CardAction className='flex flex-wrap gap-2'>
                <Button type='button' onClick={() => makeAdmin(user.id)}>
                  {language === 'english' ? 'Make admin' : 'تعيين مسؤول'}
                </Button>
              <Button type='button' variant='destructive' onClick={() => DeleteUser(user.id)}>
                {language === 'english' ? 'Delete user' : 'حذف المستخدم'}
              </Button>
            </CardAction>
          </Card>
        ))}
      </div>
      {!FetchingError?<Paginate page={page} maxPages={maxNoOfPages} setPage={setPage} />:null}
    </>
  )
}
