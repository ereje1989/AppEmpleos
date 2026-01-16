export interface IJobs {
    "00-warning":      string;
    "0-legal-notice":  string;
    "job-count":       number;
    "total-job-count": number;
    jobs:              Job[];
}

export interface Job {
    id:                          number;
    url:                         string;
    title:                       string;
    company_name:                string;
    company_logo:                string;
    category:                    string;
    tags:                        string[];
    job_type:                    JobType;
    publication_date:            Date;
    candidate_required_location: string;
    salary:                      string;
    description:                 string;
    company_logo_url?:           string;
}

export enum JobType {
    Contract = "contract",
    Freelance = "freelance",
    FullTime = "full_time",
    PartTime = "part_time",
}

export type RootStackParamList = {
  home: undefined; 
  job: JobParams; 
  profile: undefined;
  favorites: undefined;
 
};

type JobParams = {
  jobId: string | number;
  logo?: string;
  titulo: string;
  name: string;
  ubicacion: string;
  category: string;
  salary: string;
  fecha: Date | string;
  description: string;
};