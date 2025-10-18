
target = int(input('Plz Enter Target Number: '))
num = list(range(1, 10))  


def sum_of_num(target):
    for index, i in enumerate(num):
        difference = target - i 
        if difference in num:  
            index_difference = num.index(difference)
            index_num = num.index(i)
            print(f" ${target}  is sum of {index_num}({i}) + {index_difference}({difference})")


sum_of_num(target)
