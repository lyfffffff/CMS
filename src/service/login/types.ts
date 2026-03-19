interface IAccount {
  name: string
  password: string
}
interface ILoginResult {
  id: number
  name: string
  token: string
}

interface IUserInfo {
  id: number
  name: string
  realname: string
  cellphone: number
  enable: number
  createAt: Date
  updateAt: Date
  role: Role
  department: Department
}

export interface Department {
  id: number
  name: string
  parentId: null
  createAt: Date
  updateAt: Date
  leader: string
}

export interface Role {
  id: number
  name: string
  intro: string
  createAt: Date
  updateAt: Date
}

export { IAccount, ILoginResult, IUserInfo }
