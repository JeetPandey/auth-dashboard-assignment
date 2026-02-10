from django.test import TestCase
from django.contrib.auth import authenticate


# Create your tests here.
user = authenticate(request=None, username="jeet", password="123456")
print(user)
