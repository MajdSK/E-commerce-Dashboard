import { useEffect, useState } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from '../../components/ui/card'
import { Button } from '../../components/ui/button'
import { useLanguage } from '../context/language-context'
import {
  NativeSelect,
  NativeSelectOption,
} from "../../components/ui/native-select"
import { Input } from '../../components/ui/input'
import { dataAPI } from '../App'
import {Paginate} from '../../components/pagination'

export function Products() {
function ImagesCont({ imgSrcs }: { imgSrcs: string[] }) {
  const [activeProductImage, setActiveProductImage] = useState<string>(imgSrcs[0]);
  return (
    <div className='w-[95%] grid grid-cols-[1fr,20px] grid-rows-5'>
      <div className='row-span-5'>
        <img className='object-cover' src={activeProductImage} alt="preview product image" />
      </div>
      {imgSrcs.map((imgSrc, index) => {
        return (
          <img onClick={() => setActiveProductImage(imgSrc)} src={imgSrc} alt={`product's image no.${index}`} />
        );
      }
      )
      }
    </div>
  )
}

  interface productsData {
    id: number
    name: string
    img: string[]
    descreption: string
    seller: {
      id: number
      name: string
      email: string
      wallet: number
      email_verified_at: string
      created_at: string
      updated_at: string
    }
    category: string
    brand: string
    price: number
  }
  interface productData {
    type: string,
    name: string,
    description: string,
    category: string,
    brand: string,
    price: number,
    image: FileList | null
  }
  const [page, setPage] = useState<number>(1);
  const [products, setProducts] = useState<productsData[]>([]);
  const [maxNoOfPages, setMaxPagesNo] = useState<number>(1);
  const {makelanguage, language, setlanguage} = useLanguage() as unknown as {
    makelanguage: () => void;
    language: string ;
    setlanguage: (value: string | ((prev: string) => string)) => void;
  };
  const [type, setType] = useState<string>('');
  const [images, setImages] = useState<FileList | null>(null);
  const [error, setError] = useState<string>('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);
  const [newProductData, setNewProductData] = useState<Object>({
    type: '',
    name: '',
    description: '',
    category: '',
    brand: '',
    price: 0,
    image: null
  });
  useEffect(() => {
    const theProducts = async () => {
      try {
        const response = await dataAPI.get('', { params: { limit: 50, page } });
        setProducts(JSON.parse(response?.data));
        setError('')
      } catch (err: any) {
        console.error(err?.response?.data?.message)
        setError( (language === 'english' ? 'Failed to load products.' : 'فشل تحميل المنتجات.'))
      }
    };
    theProducts();
  }, [page]);
  useEffect(() => {
    const refreshPagesNumber = async () => {
      const response = await dataAPI.get('');
      setMaxPagesNo(JSON.parse(response.data));
    }
    refreshPagesNumber();
  }, [uploadSuccess]);
  const uploadFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    let files = e.target.files;
    if (files && files?.length <= 5) {
      setImages(files);
      setError('');
    }
    else {
      setError('You can only upload up to 5 images');
      e.target.value = '';
    }
  }
  const changeType = (e: React.ChangeEvent<HTMLSelectElement>) => {
    let newType = e.target.value;
    setType(newType);
  }
  const submitHandler = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProdDataObject: productData = {
      type: type,
      name: String(formData.get('name')),
      description: String(formData.get('description')),
      category: String(formData.get('category')),
      brand: String(formData.get('brand')),
      price: Number(formData.get('price')),
      image: images
    };
    setNewProductData(newProdDataObject);
    try {
      await dataAPI.post('', JSON.stringify(newProductData));
      setUploadSuccess(true);
      setTimeout(() => {
      setUploadSuccess(false)
      }, 3000);
      e.currentTarget.reset();
    } catch (err: any) {
      setUploadError(err.response?.data?.message || 'an error occured while uploading the new product, please try again!');
    }
  }

  const openAddProductForm = () => {
    document.getElementById('add-product-overlay')?.classList.replace('hidden', 'flex')
  }

  const closeAddProductForm = () => {
    document.getElementById('add-product-overlay')?.classList.replace('flex', 'hidden')
  }

  const showSellerDetails = (id: number) => {
    document.getElementById(`product-seller-${id}`)?.classList.replace('hidden', 'flex')
  }

  const hideSellerDetails = (id: number) => {
    document.getElementById(`product-seller-${id}`)?.classList.replace('flex', 'hidden')
  }

  return (
    <>
      <Card className='mb-4'>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <CardTitle>{language === 'english' ? 'Products' : 'المنتجات'}</CardTitle>
            <CardDescription>{language === 'english' ? 'These are the products in your application' : 'هذه هي المنتجات في تطبيقك'}</CardDescription>
          </div>
          <CardAction className='mt-1.5'>
            <Button type='button' onClick={openAddProductForm}>{language === 'english' ? 'Add a Product' : 'إضافة منتج'}</Button>
          </CardAction>
        </CardHeader>
      </Card>
      {error ? (
        <div className='mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
          { (language === 'english' ? 'Failed to load products.' : 'فشل تحميل المنتجات.')}
        </div>
      ) : null}
      <div id='add-product-overlay' onClick={closeAddProductForm} className='hidden h-fit sm:h-full absolute top-0 right-0 left-0 items-center justify-center p-0 m-0 bg-black/40 backdrop-blur-2xl'>
        <div onClick={(e) => { e.stopPropagation() }} className={`w-full max-w-4xl p-4 transition-all duration-500 ${(uploadError !== null || uploadSuccess) ? ' opacity-0' : ' opacity-100'}`}>
          <Card>
            <CardHeader>
              <CardTitle>{language === 'english' ? 'Add a Product' : 'إضافة منتج'}</CardTitle>
              <CardDescription>{language === 'english' ? 'Enter the item details and upload photos' : 'أدخل تفاصيل المنتج وحمّل الصور'}</CardDescription>
            </CardHeader>
            <CardContent>
              <form id='ProdForm' onSubmit={submitHandler} method='POST' className='grid gap-4 sm:grid-cols-2'>
                <div className='space-y-2'>
                  <label className='block text-sm font-medium'>{language === 'english' ? 'Product Type' : 'نوع المنتج'}</label>
                  <NativeSelect onChange={changeType}>
                    <NativeSelectOption value='phone'>{language === 'english' ? 'Phone' : 'هاتف'}</NativeSelectOption>
                    <NativeSelectOption value='laptop'>{language === 'english' ? 'Laptop' : 'لابتوب'}</NativeSelectOption>
                    <NativeSelectOption value='accessory'>{language === 'english' ? 'Accessory' : 'ملحق'}</NativeSelectOption>
                  </NativeSelect>
                </div>

                <div className='space-y-2'>
                  <label className='block text-sm font-medium'>{language === 'english' ? 'Product Name' : 'اسم المنتج'}</label>
                  <Input required name='name' className='w-full rounded-md border px-3 py-2' placeholder={language === 'english' ? 'Product name' : 'اسم المنتج'} />
                </div>

                <div className='space-y-2 sm:col-span-2'>
                  <label className='block text-sm font-medium'>{language === 'english' ? 'Description' : 'الوصف'}</label>
                  <textarea required maxLength={350} name='descreption' className='w-full rounded-md border px-3 py-2 resize-none' placeholder={language === 'english' ? 'Product description' : 'وصف المنتج'} rows={4} />
                </div>

                <div className='space-y-2'>
                  <label className='block text-sm font-medium'>{language === 'english' ? 'Category' : 'الفئة'}</label>
                  <Input required name='category' className='w-full rounded-md border px-3 py-2' placeholder={language === 'english' ? 'Category' : 'الفئة'} />
                </div>

                <div className='space-y-2'>
                  <label className='block text-sm font-medium'>{language === 'english' ? 'Brand' : 'العلامة التجارية'}</label>
                  <Input required name='brand' className='w-full rounded-md border px-3 py-2' placeholder={language === 'english' ? 'Brand name' : 'اسم العلامة التجارية'} />
                </div>

                <div className='space-y-2'>
                  <label className='block text-sm font-medium'>{language === 'english' ? 'Price' : 'السعر'}</label>
                  <Input required type='number' name='price' className='w-full rounded-md border px-3 py-2' placeholder='0.00' />
                </div>

                <div className='space-y-2 sm:col-span-2'>
                  <label className='block text-sm font-medium'>{language === 'english' ? 'Photos' : 'الصور'} </label>
                  <span className='text-red-500 ml-auto'>{error}</span>
                  <Input onChange={uploadFiles} required multiple type='file' accept='image/png,image/jpeg' name='image' className='w-full rounded-md border px-3 py-2 text-sm' />
                </div>

                <div className='sm:col-span-2 flex items-center justify-end gap-3'>
                  <Button type='submit'>{(language === 'english' ? 'Save Product' : 'حفظ المنتج')}</Button>
                  <Button type='button' variant='secondary' onClick={closeAddProductForm}>{language === 'english' ? 'Cancel' : 'إلغاء'}</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
        <div onClick={(e) => { e.stopPropagation() }} className={`w-full max-w-4xl p-4 transition-all duration-500 fixed ${(uploadSuccess) ? ' opacity-100 z-100' : ' opacity-0 -z-10'}`}>
          <Card>
            <CardHeader>
              <CardTitle>{language === 'english' ? 'Uploaded successfully' : 'تم اضافة المنتج الجديد بنجاح'}</CardTitle>
            </CardHeader>
            <CardContent className='pr-10 pb-10'>
              <p>{language === 'english' ? 'the new product\'s details: ' : 'مواصفات المنتج الجديد:'}</p>
              {
                Object.entries(newProductData).map((key, index) => {
                  if (typeof key[1] === 'string' || typeof key[1] === 'number') return (
                    <p key={index} className='pb-4'>{key[0]}: {key[1]}</p>
                  );
                })
              }
            </CardContent>
          </Card>
        </div>
        <div onClick={(e) => { e.stopPropagation() }} className={`w-full max-w-4xl p-4 transition-all duration-500 fixed ${(uploadError) ? ' opacity-100 z-100' : ' opacity-0 -z-10'}`}>
          <Card>
            <CardHeader>
              <CardTitle>{language === 'english' ? 'Uploaded wasn\'t successfull' : 'حدث خطأ ما اثناء تحميل الملف'}</CardTitle>
            </CardHeader>
            <CardContent>
              {uploadError}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className='space-y-4'>
        {products.map(product => (
          <Card key={product.id}>
            <div id={`product-seller-${product.id}`} onClick={() => hideSellerDetails(product.id)} className='hidden fixed inset-0 z-50 w-full h-full items-center justify-center p-0 m-0 bg-black/40 backdrop-blur-2xl'>
              <div onClick={e => e.stopPropagation()} className='w-full max-w-3xl p-4'>
                <Card>
                  <CardHeader>
                    <CardTitle>{product.seller.name}</CardTitle>
                    <CardDescription>{language === 'english' ? 'Seller details' : 'تفاصيل البائع'}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>{language === 'english' ? 'Email:' : 'البريد الإلكتروني:'} <span className='text-primary'>{product.seller.email}</span></p>
                    <p>{language === 'english' ? 'Balance:' : 'الرصيد:'} <span className='text-primary'>${product.seller.wallet}</span></p>
                    <p>{language === 'english' ? 'Email verified at:' : 'تم التحقق من البريد الإلكتروني في:'} <span className='text-primary'>{product.seller.email_verified_at}</span></p>
                    <p>{language === 'english' ? 'Created at:' : 'تم الإنشاء في:'} <span className='text-primary'>{product.seller.created_at}</span></p>
                    <p>{language === 'english' ? 'Updated at:' : 'آخر تحديث في:'} <span className='text-primary'>{product.seller.updated_at}</span></p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <CardHeader>
              <CardTitle>{product.name}</CardTitle>
              <CardDescription>{product.category} · {product.brand}</CardDescription>
            </CardHeader>
            <CardContent>
              <ImagesCont imgSrcs={product.img} />
              <p className='cursor-pointer' onClick={() => showSellerDetails(product.id)}>
                {language === 'english' ? 'Seller:' : 'البائع:'} <span className='text-primary'>{product.seller.name}</span>
              </p>
              <p>{language === 'english' ? 'Price:' : 'السعر:'} <span className='text-primary'>${product.price}</span></p>
              <p>{language === 'english' ? 'Category:' : 'الفئة:'} <span className='text-primary'>{product.category}</span></p>
              <p>{language === 'english' ? 'Brand:' : 'الماركة:'} <span className='text-primary'>{product.brand}</span></p>
              <p>{language === 'english' ? 'Description:' : 'الوصف:'} <span className='text-primary'>{product.descreption}</span></p>
            </CardContent>
          </Card>
        ))}
      </div>
      {(!error)?<Paginate page={page} maxPages={maxNoOfPages} setPage={setPage}/>:null}
    </>
  )
}