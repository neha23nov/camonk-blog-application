import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogService } from '@/services/blogService';
import { CreateBlogInput } from '@/types/blog';

export const useBlogsQuery = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: blogService.getAllBlogs,
  });
};

export const useBlogQuery = (id: number | null) => {
  return useQuery({
    queryKey: ['blog', id],
    queryFn: () => blogService.getBlogById(id!),
    enabled: !!id,
  });
};

export const useCreateBlogMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (blog: CreateBlogInput) => blogService.createBlog(blog),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};
