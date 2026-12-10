import type {MetadataRoute} from 'next';export default function robots():MetadataRoute.Robots{return {rules:{userAgent:'*',allow:'/',disallow:['/akun','/admin','/auth','/atur-ulang-kata-sandi']}}}
